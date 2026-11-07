/* ===== Association nœud -> générateur ===== */
const ALLS=['ou','on','an','in','oi','ch','gn','eau'];
const snd=(focus,extra)=>['snd',{focus,known:ALLS.concat(extra||[]),build:true}];
const NG={
 'FR-PHO-01':['phono_syllables'],'FR-PHO-02':['phono_rhyme_init'],
 'FR-COD-01':['vowel',{focus:['a','i','o'],known:['a','i','o']}],
 'FR-COD-02':['vowel',{focus:['u','é'],known:['a','i','o','u','é']}],
 'FR-COD-03':['init',{focus:['l','r','m','s'],known:['a','o','l','r','m','s']}],
 'FR-COD-04':['init',{focus:['p','t','n','f'],known:['l','r','m','s','p','t','n','f']}],
 'FR-COD-05':['init',{focus:['b','d','v','j'],known:['p','t','n','f','b','d','v','j']}],
 'FR-COD-06':['init_extra'],
 'FR-SYL-01':['syl',{cons:['l','r','m','s','p','t'],vows:['a','i','o','u']}],
 'FR-SYL-02':['syl_cvc'],
 'FR-MOT-01':['read',{d:5}],'FR-MOT-02':['tool_words'],
 'FR-GCX-ou':snd(['ou']),'FR-GCX-on':snd(['on']),'FR-GCX-an':snd(['an']),'FR-GCX-in':snd(['in']),'FR-GCX-oi':snd(['oi']),
 'FR-GCX-ch':snd(['ch']),'FR-GCX-gn':snd(['gn']),'FR-GCX-ill':snd(['ill'],['ill']),'FR-GCX-eau':snd(['eau']),
 'FR-GCX-ai':snd(['ai'],['ai']),'FR-GCX-eu':snd(['eu'],['eu']),'FR-GCX-ph':snd(['ph','qu','gu'],['ph','qu','gu']),
 'FR-GCX-var':['sound_variants'],
 'FR-FLU-01':['sent',{d:8}],'FR-FLU-02':['fluency'],
 'FR-COM-01':['comp_sentence'],'FR-COM-02':['story_who_where'],'FR-COM-03':['story_order'],'FR-COM-04':['story_q'],'FR-COM-05':['say_story'],
 'FR-COM-06':['read_text'],'FR-COM-07':['story_infer'],'FR-COM-08':['book_log'],
 'FR-ECR-01':['trace_strokes'],'FR-ECR-02':['trace_letters_round'],'FR-ECR-03':['trace_letters_bridge'],'FR-ECR-04':['trace_letters_loop'],
 'FR-ECR-05':['trace_letters_shoulder'],'FR-ECR-06':['trace_caps'],
 'FR-ECR-07':['syllb',{cons:['l','r','m','s','p','t','n','b'],vows:['a','i','o','u']}],
 'FR-ECR-08':['copy_word'],'FR-ECR-09':['copy_sentence'],'FR-ECR-10':['build',{d:9}],'FR-ECR-11':['sort',{d:10}],'FR-ECR-12':['free_write'],
 'FR-VOC-01':['vocab_school'],'FR-VOC-02':['vocab_sort'],'FR-VOC-03':['word_family'],
 'FR-GRA-01':['maj',{d:8}],'FR-GRA-02':['gender',{d:5,art:['un','une']}],'FR-GRA-03':['verb_find'],'FR-GRA-04':['gender',{d:8,art:['le','la']}],'FR-GRA-05':['plural',{d:10}],
 'FR-ORT-01':['orth_rules'],
 'FR-ORA-01':['oral_sentences'],'FR-ORA-02':['oral_describe'],'FR-ORA-03':['oral_rephrase'],'FR-ORA-04':['poem'],
 'MA-NUM-01':['count',{lo:1,hi:10}],'MA-NUM-02':['count',{lo:11,hi:20}],'MA-NUM-03':['compare_sets'],'MA-NUM-04':['trace_digits'],
 'MA-NUM-05':['seq',{lo:1,hi:20}],'MA-NUM-06':['cmp_mix',{lo:1,hi:20}],'MA-NUM-07':['decomp'],'MA-NUM-08':['comp10'],
 'MA-NUM-09':['seq',{lo:10,hi:59}],'MA-NUM-10':['tens',{t0:1,t1:5,kinds:['read','dz','un']}],'MA-NUM-11':['tens',{t0:6,t1:9,kinds:['read','dz','un']}],
 'MA-NUM-12':['cmp_mix',{lo:30,hi:99}],'MA-NUM-13':['number_line_place'],'MA-NUM-14':['skip_count'],
 'MA-CAL-01':['add',{max:10,pics:1}],'MA-CAL-02':['add',{max:10}],'MA-CAL-03':['dbl'],'MA-CAL-04':['add',{max:20}],
 'MA-CAL-05':['sub',{max:10,pics:1}],'MA-CAL-06':['sub',{max:10}],'MA-CAL-07':['sub',{max:20}],
 'MA-CAL-08':['chain_calc'],'MA-CAL-09':['tens_calc'],'MA-CAL-10':['tu_calc'],'MA-CAL-11':['repeat_add'],'MA-CAL-12':['mental'],
 'MA-PRB-01':['prob',{kinds:['plus','tot']}],'MA-PRB-02':['prob',{kinds:['moins']}],'MA-PRB-03':['prob',{kinds:['diff']}],'MA-PRB-04':['prob_mixed'],'MA-PRB-05':['explain'],
 'MA-MES-01':['compare_measures'],'MA-MES-02':['length'],'MA-MES-03':['mass_capacity'],'MA-MES-04':['clock'],'MA-MES-05':['calendar'],'MA-MES-06':['money'],
 'MA-GEO-01':['space'],'MA-GEO-02':['arrow_code'],'MA-GEO-03':['shape'],'MA-GEO-04':['solids'],'MA-GEO-05':['trace_ruler'],'MA-GEO-06':['grid_copy'],
 'MA-DAT-01':['data'],'MA-DAT-02':['bar_chart'],
 'QM-VIV-01':['sort_living'],'QM-VIV-02':['savanna_animals'],'QM-VIV-03':['seed'],'QM-ESP-01':['plan'],'QM-MAT-01':['solid_liquid'],'QM-MAT-02':['water_states'],
 'EM-EMO-01':['emotions'],'EM-REG-01':['rules_sort'],'EM-REG-02':['feelings_phrase'],'EM-DEB-01':['family_council'],
 'EN-ENG-01':['en_colours'],'EN-ENG-02':['en_numbers'],'EN-ENG-03':['en_animals'],'EN-ENG-04':['en_greetings']
};
/* Épreuve de placement (5 minutes) : compétence -> nœud pré-validé si les 2 réponses sont justes */
const PLACEMENT=[
 {n:'MA-NUM-01',g:'count',P:{lo:3,hi:9},label:'Compter jusqu’à 10'},
 {n:'MA-NUM-02',g:'count',P:{lo:12,hi:19},label:'Compter jusqu’à 20'},
 {n:'MA-NUM-06',g:'compare',P:{lo:2,hi:19},label:'Comparer des nombres'},
 {n:'MA-CAL-02',g:'add',P:{max:10},label:'Additionner'},
 {n:'FR-COD-01',g:'vowel',P:{focus:['a','i','o'],known:['a','i','o']},label:'Entendre les voyelles'},
 {n:'FR-COD-03',g:'init',P:{focus:['l','r','m','s'],known:['a','o','l','r','m','s']},label:'Lettres et sons'},
 {n:'FR-SYL-01',g:'syl',P:{cons:['l','r','m','s','p','t'],vows:['a','i','o','u']},label:'Lire des syllabes'}
];
/* nœuds de prérequis tirés avec la compétence de placement : qui est pré-validé aussi */
const PLACE_ALSO={'MA-NUM-02':['MA-NUM-01'],'MA-CAL-02':['MA-NUM-01','MA-NUM-02'],'FR-COD-03':['FR-PHO-01','FR-PHO-02','FR-COD-01','FR-COD-02'],'FR-SYL-01':['FR-PHO-01','FR-PHO-02','FR-COD-01','FR-COD-02','FR-COD-03'],'MA-NUM-06':['MA-NUM-01','MA-NUM-02','MA-NUM-03','MA-NUM-05']};
const FNAME=n=>NG[n]?NG[n][0]:null;
