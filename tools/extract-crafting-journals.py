#!/usr/bin/env python3
"""Gera data/crafting-journals.json a partir do items.xml do ao-bin-dumps.

Uso (na raiz do repositório):
    python3 tools/extract-crafting-journals.py /caminho/para/items.xml

O que o script faz:
1. Lê os quatro diários de fabricação (WARRIOR, HUNTER, MAGE, TOOLMAKER) e, para cada tier, a capacidade
   (`maxfame`) e a lista de itens válidos (`validitem`) — a regra real do jogo.
2. Deriva uma associação GLOBAL `craftingCategory` -> diário e registra só as exceções (por família de item).
3. VERIFICA, para todos os itens de data/equipment-recipes/*.json, que a associação derivada reproduz exatamente
   as listas do jogo. Se divergir em algum item, o script aborta sem gravar.
Não usa dependências externas.
"""
import collections, glob, hashlib, json, os, re, sys
import xml.etree.ElementTree as ET

CODES = ['WARRIOR', 'HUNTER', 'MAGE', 'TOOLMAKER']
SPLIT_CATEGORIES = {'offhand'}          # categoria que se divide entre diários: cada família é registrada explicitamente


def family(item_id):
    return re.sub(r'^T\d+_', '', item_id)


def main(xml_path):
    raw = open(xml_path, 'rb').read()
    blob_sha = hashlib.sha1(b'blob ' + str(len(raw)).encode() + b'\0' + raw).hexdigest()
    text = raw.decode('utf-8')

    capacity = {c: {} for c in CODES}
    valid = {}                                            # (código, tier) -> {ids}
    for block in re.findall(r'<journalitem\b.*?</journalitem>', text, re.S):
        el = ET.fromstring(block)
        m = re.match(r'T(\d)_JOURNAL_(WARRIOR|HUNTER|MAGE|TOOLMAKER)$', el.get('uniquename'))
        if not m:
            continue
        tier, code = int(m.group(1)), m.group(2)
        capacity[code][str(tier)] = int(el.get('maxfame'))
        valid[(code, tier)] = {v.get('id') for v in el.iter('validitem')}

    items = []
    for f in sorted(glob.glob('data/equipment-recipes/*.json')):
        if f.endswith('index.json'):
            continue
        items += json.load(open(f, encoding='utf-8'))['items']

    # verdade do jogo: em qual diário (do MESMO tier) cada item está listado
    truth = {}
    for it in items:
        hits = [c for c in CODES if it['id'] in valid.get((c, it['tier']), ())]
        assert len(hits) <= 1, 'item em mais de um diário: %s %s' % (it['id'], hits)
        truth[it['id']] = hits[0] if hits else None

    # regra global: diário majoritário de cada categoria (exceto as categorias divididas)
    votes = collections.defaultdict(collections.Counter)
    for it in items:
        cat = it['craftingCategory']
        if cat and cat not in SPLIT_CATEGORIES and truth[it['id']]:
            votes[cat][truth[it['id']]] += 1
    category_to_journal = {c: v.most_common(1)[0][0] for c, v in sorted(votes.items())}

    # exceções por família (todas as ocorrências da família precisam concordar entre os tiers)
    per_family = collections.defaultdict(set)
    for it in items:
        cat = it['craftingCategory']
        rule = None if cat in SPLIT_CATEGORIES else category_to_journal.get(cat)
        if rule != truth[it['id']] or cat in SPLIT_CATEGORIES:
            per_family[family(it['id'])].add(truth[it['id']])
    overrides = {}
    for fam, outcomes in sorted(per_family.items()):
        # uma família só vira override se todos os seus itens "fora da regra" têm o mesmo resultado
        assert len(outcomes) == 1, 'família com resultados diferentes entre tiers: %s %s' % (fam, outcomes)
        overrides[fam] = next(iter(outcomes))

    # verificação final: regra + exceções reproduzem 100% das listas do jogo
    def resolve(it):
        fam = family(it['id'])
        if fam in overrides:
            code = overrides[fam]
        else:
            code = category_to_journal.get(it['craftingCategory'])
        if code and str(it['tier']) not in capacity[code]:
            return None
        return code
    wrong = [(it['id'], resolve(it), truth[it['id']]) for it in items if resolve(it) != truth[it['id']]]
    assert not wrong, 'a associação não reproduz o jogo em %d itens: %s' % (len(wrong), wrong[:5])

    out = {
        'schemaVersion': 1,
        'source': {
            'repository': 'ao-data/ao-bin-dumps',
            'file': 'items.xml',
            'gitBlobSha': blob_sha,
            'generatedBy': 'tools/extract-crafting-journals.py',
        },
        'journals': {c: {'capacity': capacity[c]} for c in CODES},
        'categoryToJournal': category_to_journal,
        'familyOverrides': overrides,
        'notes': [
            'Capacidade = maxfame de cada diário no items.xml. Os valores NÃO dobram sempre: T7 = 28380 e T8 = 58590.',
            'Associação: familyOverrides (por família, sem o prefixo de tier) tem prioridade; depois categoryToJournal pela craftingCategory.',
            'A categoria offhand se divide entre diários e não tem regra global: toda família de mão secundária está em familyOverrides.',
            'Valor null em familyOverrides = o item não consta na lista de nenhum diário (protótipos T8 e T4-T8 2H_IRONGAUNTLETS_HELL). Não confirmado se o jogo os aceita.',
            'Cada diário lista apenas itens do próprio tier. O atributo mintier do dump sugere que itens de tier maior possam preencher diários menores, mas isso não está modelado nem confirmado.',
        ],
    }
    with open('data/crafting-journals.json', 'w', encoding='utf-8') as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1, sort_keys=False)
        fh.write('\n')
    print('ok: %d itens verificados | %d categorias | %d exceções por família | items.xml blob %s'
          % (len(items), len(category_to_journal), len(overrides), blob_sha))


if __name__ == '__main__':
    if len(sys.argv) != 2 or not os.path.exists(sys.argv[1]):
        sys.exit(__doc__)
    main(sys.argv[1])
