// Palavras do jogo: sempre UMA palavra, com duas dicas de uma palavra cada.
// Formato: Palavra:dica1,dica2 separadas por ponto e vírgula, dentro do nível de dificuldade.
const TEMAS = {
  biblico: { nome: "Bíblico",
    facil: `
      Adão:primeiro,costela;Eva:mulher,fruto;Éden:jardim,paraíso;Serpente:tentação,rasteja;Caim:assassino,irmão;Abel:vítima,irmão;Noé:barco,animais;Arca:salvação,madeira;
      Dilúvio:chuva,água;Pomba:ave,paz;Babel:torre,confusão;Abraão:pai,fé;Sara:riso,estéril;Isaque:sacrifício,filho;Jacó:gêmeo,escada;José:sonhador,túnica;
      Túnica:roupa,colorida;Egito:Nilo,escravidão;Faraó:rei,teimoso;Pirâmide:faraó,triângulo;Moisés:cajado,libertador;Cesto:bebê,rio;Cajado:pastor,vara;Praga:castigo,dez;
      Gafanhoto:inseto,nuvem;Rã:verde,pula;Piolho:cabeça,coceira;Trevas:escuridão,noite;Páscoa:libertação,cordeiro;Cordeiro:ovelha,inocente;Êxodo:saída,livro;Deserto:areia,quarenta;
      Mandamento:lei,dez;Bezerro:ouro,idolatria;Tenda:acampamento,lona;Altar:oferta,pedra;Véu:templo,rasgou;Dízimo:décimo,oferta;Sábado:descanso,sétimo;Mel:abelha,doce;
      Muralha:cidade,proteção;Trombeta:sopro,anúncio;Espião:segredo,disfarce;Sansão:força,cabelo;Dalila:traidora,tesoura;Rute:moabita,nora;Samuel:profeta,chamado;Davi:pastor,harpa;
      Golias:gigante,filisteu;Gigante:enorme,altura;Harpa:cordas,anjo;Salomão:sábio,templo;Sabedoria:conhecimento,dom;Templo:sagrado,construção;Viúva:marido,oferta;Azeite:oliva,óleo;
      Osso:esqueleto,cachorro;Daniel:cova,sonhos;Leão:juba,cova;Cova:buraco,leões;Jonas:peixe,fuga;Baleia:mar,Jonas;Ester:rainha,coragem;Jó:sofrimento,feridas;
      Paciência:espera,calma;Salmo:cântico,Davi;Provérbio:ditado,conselho;Gênesis:começo,criação;Números:censo,matemática;Juízes:líderes,Débora;Profeta:mensagem,futuro;Anjo:asas,mensageiro;
      Gabriel:anjo,anúncio;Miguel:arcanjo,guerreiro;Satanás:inimigo,acusador;Demônio:mal,expulsar;Pecado:erro,desobediência;Maria:mãe,virgem;Isabel:prima,Batista;Belém:nascimento,cidade;
      Manjedoura:berço,estábulo;Estábulo:animais,nascimento;Estrela:brilho,magos;Mago:presente,oriente;Ouro:metal,presente;Herodes:rei,cruel;Nazaré:cidade,Jesus;Carpinteiro:madeira,José;
      Batismo:água,mergulho;Poço:água,fundo;Jerusalém:santa,templo;Jesus:salvador,Nazaré;Salvador:resgate,Bahia;Pedro:pedra,chaves;João:amado,Batista;Tomé:dúvida,dedo;
      Mateus:impostos,evangelho;Judas:traidor,moedas;Beijo:lábios,traição;Marcos:evangelho,curto;Lucas:médico,evangelho;Evangelho:notícia,boa;Multiplicação:pães,peixes;Tempestade:mar,vento;
      Milagre:impossível,cura;Vinho:uva,Caná;Semeador:terra,grãos;Semente:planta,terra;Trigo:pão,espiga;Ovelha:perdida,lã;Pastor:rebanho,igreja;Porco:lama,rosa;
      Zaqueu:baixinho,árvore;Lázaro:ressuscitou,Betânia;Marta:ocupada,cozinha;Cálice:taça,vinho;Ceia:jantar,última;Traição:Judas,infidelidade;Galo:canto,madrugada;Espada:lâmina,guerreiro;
      Chicote:açoite,couro;Espinho:rosa,coroa;Coroa:rei,cabeça;Cruz:madeira,símbolo;Paulo:cartas,Tarso;Roma:império,Itália;Apocalipse:fim,revelação;Dragão:fogo,cauda;
      Besta:marca,Apocalipse;Oração:joelhos,conversa;Jejum:fome,abstinência;Louvor:música,adoração;Testamento:herança,antigo;Versículo:trecho,capítulo;Israel:povo,Jacó;Tribo:doze,índios;
      Perdão:desculpa,setenta;Salvação:resgate,eterna;Reino:rei,céus`,
    medio: `
      Matusalém:velho,longevidade;Corvo:ave,preto;Ló:sobrinho,Sodoma;Sodoma:fogo,destruição;Rebeca:camelos,gêmeos;Esaú:peludo,caçador;Lentilha:guisado,primogenitura;Raquel:amada,pastora;
      Lia:irmã,trocada;Levi:sacerdotes,tribo;Judá:tribo,leão;Benjamim:caçula,copo;Potifar:oficial,esposa;Arão:irmão,sacerdote;Miriã:irmã,tamborim;Sarça:fogo,planta;
      Granizo:gelo,chuva;Primogênito:primeiro,filho;Maná:pão,céu;Codorna:ave,carne;Sinai:monte,lei;Tábua:pedra,lei;Ídolo:estátua,falso;Tabernáculo:tenda,adoração;
      Incenso:fumaça,perfume;Sacerdote:templo,Levi;Sacrifício:entrega,altar;Aliança:pacto,anel;Canaã:prometida,terra;Jumenta:Balaão,montaria;Josué:sucessor,sol;Jericó:muralha,trombetas;
      Raabe:Jericó,cordão;Débora:juíza,palmeira;Gideão:trezentos,lã;Lã:ovelha,orvalho;Filisteu:inimigo,Golias;Noemi:sogra,amarga;Boaz:campo,resgatador;Espiga:trigo,milho;
      Ana:estéril,oração;Saul:rei,ciumento;Jônatas:amigo,príncipe;Absalão:cabelo,rebelde;Sabá:rainha,visita;Cedro:madeira,Líbano;Jezabel:rainha,má;Elias:profeta,carruagem;
      Carruagem:cavalos,rodas;Eliseu:profeta,sucessor;Lepra:pele,doença;Isaías:profeta,Messias;Jeremias:profeta,choro;Ezequiel:profeta,ossos;Sadraque:fornalha,Mesaque;Fornalha:fogo,quente;
      Nabucodonosor:rei,estátua;Babilônia:exílio,império;Exílio:longe,cativeiro;Zacarias:mudo,sacerdote;Neemias:muros,copeiro;Hamã:vilão,forca;Forca:corda,pescoço;Vaidade:espelho,orgulho;
      Levítico:leis,sacerdotes;Deuteronômio:quinto,repetição;Crônicas:reis,história;Profecia:futuro,anúncio;Arcanjo:Miguel,chefe;Querubim:asas,arca;Lúcifer:queda,orgulho;Jordão:rio,batismo;
      Galileia:mar,região;Samaritano:bondoso,estrada;Messias:ungido,esperado;Emanuel:Deus,conosco;Apóstolo:doze,enviado;Discípulo:aluno,seguidor;André:pescador,Pedro;Tiago:apóstolo,irmão;
      Filipe:apóstolo,etíope;Parábola:história,ensino;Mostarda:amarela,minúscula;Pródigo:filho,volta;Talento:habilidade,moeda;Figueira:figos,seca;Videira:uvas,ramos;Fariseu:hipócrita,lei;
      Publicano:impostos,Mateus;Nicodemos:noite,renascer;Madalena:Maria,sepulcro;Paralítico:maca,telhado;Hosana:ramos,entrada;Oliveira:azeitona,monte;Pilatos:mãos,governador;Barrabás:solto,ladrão;
      Calvário:monte,cruz;Gólgota:caveira,cruz;Sepulcro:túmulo,vazio;Ressurreição:vida,domingo;Pentecostes:línguas,fogo;Saulo:perseguidor,Paulo;Damasco:estrada,luz;Ananias:mentira,Safira;
      Barnabé:companheiro,encorajador;Silas:prisão,Paulo;Timóteo:jovem,carta;Naufrágio:navio,afundar;Hebreus:carta,povo;Romanos:império,carta;Selo:carta,sete;Graça:favor,imerecida;
      Hebreu:povo,língua;Arrependimento:remorso,mudança`,
    dificil: `
      Enoque:arrebatado,andou;Ismael:deserto,filho;Agar:serva,egípcia;Gomorra:Sodoma,enxofre;Melquisedeque:rei,sacerdote;Labão:sogro,enganador;Rúben:primogênito,Jacó;Simeão:tribo,irmão;
      Efraim:tribo,neto;Manassés:tribo,neto;Joquebede:mãe,cesto;Zípora:esposa,Midiã;Jetro:sogro,conselho;Candelabro:velas,sete;Holocausto:queimado,oferta;Primícias:primeiros,colheita;
      Jubileu:cinquenta,festa;Circuncisão:oitavo,sinal;Balaão:jumenta,profeta;Calebe:espia,corajoso;Baraque:comandante,Débora;Jael:estaca,martelo;Midianita:inimigo,Gideão;Jefté:voto,filha;
      Eli:sacerdote,velho;Funda:pedra,arremesso;Mical:princesa,Davi;Abigail:sábia,Nabal;Nabal:tolo,rico;Urias:soldado,traído;Betsabá:banho,Salomão;Natã:profeta,repreensão;
      Roboão:filho,divisão;Jeroboão:reino,divisão;Acabe:rei,vinha;Nabote:vinha,injustiça;Baal:ídolo,falso;Carmelo:monte,fogo;Redemoinho:vento,giro;Botija:vaso,azeite;
      Naamã:leproso,mergulho;Geazi:servo,ganância;Ezequias:rei,relógio;Josias:rei,menino;Mesaque:fornalha,Sadraque;Abednego:fornalha,amigo;Belsazar:banquete,parede;Dario:rei,decreto;
      Pérsia:império,Ester;Oseias:profeta,Gômer;Joel:profeta,gafanhotos;Amós:profeta,boiadeiro;Obadias:profeta,curto;Nínive:cidade,arrependimento;Miqueias:profeta,Belém;Naum:profeta,Nínive;
      Habacuque:profeta,perguntas;Sofonias:profeta,Judá;Ageu:profeta,reconstrução;Malaquias:último,dízimos;Esdras:escriba,retorno;Mardoqueu:primo,porteiro;Vasti:rainha,recusa;Assuero:rei,banquete;
      Eclesiastes:tempo,Salomão;Cantares:amor,noivos;Lamentações:choro,livro;Serafim:asas,Isaías;Mirra:presente,amarga;Cafarnaum:cidade,Pedro;Betânia:Lázaro,Marta;Betel:pedra,Jacó;
      Betesda:tanque,cura;Siloé:tanque,cego;Samaria:poço,região;Sião:monte,Jerusalém;Judeia:região,deserto;Bartolomeu:apóstolo,Natanael;Tadeu:apóstolo,doze;Matias:substituto,sorteio;
      Caná:casamento,vinho;Joio:trigo,falso;Saduceu:fariseu,templo;Escriba:copista,lei;Jairo:filha,sinagoga;Bartimeu:cego,capa;Getsêmani:jardim,agonia;Malco:orelha,servo;
      Caifás:sacerdote,julgamento;Cireneu:ajuda,cruz;Centurião:romano,cem;Emaús:caminho,discípulos;Ascensão:subida,nuvem;Estêvão:mártir,pedras;Tarso:Paulo,cidade;Safira:pedra,Ananias;
      Tito:Creta,carta;Filemom:carta,Onésimo;Onésimo:escravo,fugitivo;Lídia:púrpura,vendedora;Priscila:Áquila,tendas;Áquila:tendas,marido;Apolo:eloquente,pregador;Dorcas:costureira,viúvas;
      Cornélio:centurião,gentio;Êutico:janela,sono;Malta:ilha,víbora;Corinto:cidade,carta;Éfeso:Diana,cidade;Filipos:cidade,carcereiro;Tessalônica:cidade,carta;Colossos:cidade,carta;
      Antioquia:cristãos,cidade;Atenas:Grécia,filósofos;Gálatas:carta,fruto;Patmos:ilha,João;Laodiceia:morna,igreja;Armagedom:batalha,fim;Alfa:primeiro,letra;Ômega:último,letra;
      Epístola:carta,Paulo;Pergaminho:couro,antigo` },
  religiao: { nome: "Religião",
    facil: `
      Fé:crença,confiança;Missa:padre,domingo;Culto:pastor,igreja;Igreja:sino,fiéis;Capela:pequena,igreja;Catedral:bispo,enorme;Santuário:romaria,sagrado;Convento:freiras,clausura;
      Vaticano:Roma,Papa;Padre:batina,missa;Papa:Vaticano,Francisco;Bispo:mitra,xadrez;Freira:hábito,convento;Monge:careca,mosteiro;Coroinha:menino,altar;Santo:auréola,imagem;
      Diabo:chifres,tridente;Cristão:Jesus,seguidor;Católico:papa,missa;Evangélico:culto,crente;Judeu:Torá,Israel;Muçulmano:Alá,Meca;Ateu:descrente,Deus;Bíblia:livro,sagrada;
      Sermão:pregação,montanha;Sino:badalo,igreja;Vela:chama,cera;Crucifixo:Jesus,parede;Terço:contas,rezar;Medalha:peito,vencedor;Imagem:estátua,foto;Hábito:freira,costume;
      Auréola:anjo,luz;Comunhão:hóstia,primeira;Confissão:pecados,padre;Casamento:noiva,aliança;Oferta:contribuição,promoção;Procissão:andor,caminhada;Hino:nacional,canto;Coral:vozes,grupo;
      Aleluia:alegria,sábado;Amém:final,concordo;Bênção:proteção,vó;Promessa:cumprir,santo;Catequese:crianças,aula;Natal:dezembro,presente;Presépio:manjedoura,miniatura;Cinzas:quarta,queimado;
      Ramos:palmas,domingo;Finados:novembro,cemitério;Culpa:remorso,consciência;Tentação:desejo,resistir;Caridade:doação,ajudar;Humildade:simplicidade,modéstia;Gratidão:obrigado,reconhecimento;Esperança:verde,última;
      Bondade:gentileza,coração;Justiça:balança,tribunal;Gula:comer,exagero;Inveja:cobiça,olho;Ira:raiva,fúria;Preguiça:rede,bicho;Alma:espírito,gêmea;Espírito:fantasma,santo;
      Céu:azul,nuvens;Paraíso:perfeito,Éden;Inferno:fogo,quente;Buda:barriga,iluminado;Alá:Deus,árabe;Fátima:pastorinhos,Portugal;Aparecida:padroeira,rio;Ioga:postura,alongamento;
      Iemanjá:mar,rainha;Axé:energia,Bahia;Sagrado:santo,divino;Voto:eleição,castidade`,
    medio: `
      Mesquita:islã,minarete;Sinagoga:judeus,templo;Mosteiro:monges,silêncio;Paróquia:comunidade,padre;Terreiro:candomblé,chão;Arcebispo:superior,diocese;Cardeal:conclave,vermelho;Frei:franciscano,irmão;
      Médium:espíritos,vidente;Missionário:viagem,evangelizar;Evangelista:pregador,Mateus;Catequista:professora,crianças;Devoto:fiel,santo;Peregrino:caminhante,viajante;Romeiro:Aparecida,caminhante;Mártir:morte,causa;
      Padroeiro:protetor,cidade;Protestante:Lutero,evangélico;Batista:imersão,igreja;Pentecostal:línguas,igreja;Budista:meditação,monge;Espírita:Kardec,médium;Pagão:batizado,sem;Cristianismo:Jesus,religião;
      Catolicismo:Roma,religião;Judaísmo:Moisés,religião;Islamismo:Maomé,religião;Budismo:Tibete,religião;Espiritismo:Kardec,reencarnação;Umbanda:caboclo,terreiro;Candomblé:orixás,África;Alcorão:livro,islã;
      Hinário:canções,livro;Pregação:mensagem,pastor;Confessionário:pecados,cabine;Hóstia:pão,comunhão;Rosário:contas,Maria;Batina:padre,preta;Turbante:cabeça,pano;Burca:mulher,cobertura;
      Crisma:óleo,confirmação;Eucaristia:hóstia,sacramento;Matrimônio:casal,sacramento;Quermesse:barracas,festa;Andor:procissão,ombros;Romaria:santuário,viagem;Peregrinação:Santiago,caminhada;Novena:dias,reza;
      Vigília:madrugada,acordado;Retiro:isolamento,espiritual;Testemunho:relato,tribunal;Conversão:mudança,moeda;Dogma:verdade,indiscutível;Doutrina:ensinamento,regras;Teologia:estudo,Deus;Advento:Natal,espera;
      Quaresma:penitência,carnaval;Ramadã:jejum,islã;Virtude:qualidade,bondade;Misericórdia:compaixão,perdão;Compaixão:piedade,próximo;Avareza:dinheiro,mesquinho;Purgatório:espera,almas;Reencarnação:renascer,vidas;
      Eternidade:infinito,sempre;Exorcismo:demônio,padre;Reforma:Lutero,obra;Lutero:teses,alemão;Maomé:profeta,montanha;Meca:peregrinação,Arábia;Carma:retorno,destino;Meditação:silêncio,concentração;
      Orixá:divindade,africano;Oxum:cachoeira,dourado;Ogum:guerreiro,ferro;Xangô:justiça,machado;Atabaque:tambor,terreiro;Búzios:conchas,adivinhar;Oferenda:entrega,flores;Tolerância:respeito,diferenças;
      Longuinho:pulinhos,achar`,
    dificil: `
      Basílica:Aparecida,igreja;Seminário:padres,estudo;Diocese:bispo,território;Diácono:auxiliar,igreja;Abade:mosteiro,chefe;Rabino:judeu,sinagoga;Xeique:árabe,líder;Presbítero:ancião,igreja;
      Sacristão:sino,igreja;Beato:santo,quase;Presbiteriano:Calvino,igreja;Metodista:Wesley,igreja;Luterano:alemão,igreja;Adventista:sábado,igreja;Hinduísta:Índia,vaca;Umbandista:terreiro,branco;
      Agnóstico:dúvida,Deus;Herege:fogueira,contrário;Protestantismo:Reforma,religião;Hinduísmo:Índia,religião;Xintoísmo:Japão,religião;Taoismo:China,equilíbrio;Torá:livro,judeus;Catecismo:livro,doutrina;
      Homilia:padre,discurso;Púlpito:pregador,microfone;Sacrário:hóstias,dourado;Batistério:água,tanque;Cripta:subterrâneo,túmulo;Campanário:sino,torre;Vitral:vidro,colorido;Turíbulo:incenso,corrente;
      Escapulário:pescoço,cordão;Relíquia:antiga,preciosa;Estola:padre,faixa;Mitra:bispo,chapéu;Quipá:judeu,chapeuzinho;Penitência:castigo,pecado;Unção:óleo,enfermos;Ordenação:padre,cerimônia;
      Sacramento:sete,batismo;Ladainha:repetição,reza;Credo:creio,espanto;Epifania:magos,revelação;Chanucá:luzes,judeus;Luxúria:desejo,pecado;Soberba:arrogância,orgulho;Limbo:esquecido,entre;
      Conclave:cardeais,eleição;Encíclica:carta,Papa;Canonização:santo,processo;Beatificação:santo,antes;Inquisição:fogueira,tribunal;Cruzada:cavaleiros,Jerusalém;Calvino:Genebra,reformador;Medina:Arábia,cidade;
      Caaba:cubo,Meca;Lourdes:França,gruta;Shiva:hindu,destruição;Ganesha:elefante,hindu;Krishna:flauta,azul;Nirvana:Kurt,paz;Mantra:repetição,om;Oxalá:branco,pai;
      Iansã:ventos,raios;Oxóssi:caçador,mata;Kardec:Allan,espiritismo;Seita:fanatismo,líder;Profano:mundano,oposto;Ecumenismo:união,igrejas;Clausura:isolamento,freiras;Celibato:solteiro,padre;
      Expedito:urgente,santo` },
  gerais: { nome: "Conhecimentos gerais",
    facil: `
      Energia:força,luz;Eletricidade:choque,tomada;Ímã:geladeira,atrai;Velocidade:rapidez,radar;Temperatura:termômetro,graus;Ferro:metal,passar;Prata:segundo,metal;Diamante:joia,duro;
      Gasolina:posto,carro;Carvão:churrasco,preto;Ferrugem:oxidação,laranja;Bactéria:micróbio,infecção;Vírus:gripe,computador;Vacina:injeção,imunidade;Dengue:mosquito,febre;Febre:termômetro,quente;
      Vitamina:fruta,C;Coração:bate,amor;Cérebro:pensar,cabeça;Pulmão:respirar,cigarro;Estômago:digestão,barriga;Pele:órgão,toque;Sangue:vermelho,vampiro;Músculo:força,academia;
      Esqueleto:ossos,Halloween;Planeta:Terra,órbita;Terra:solo,planeta;Marte:vermelho,planeta;Lua:noite,cheia;Sol:calor,amarelo;Universo:infinito,tudo;Foguete:lançamento,espaço;
      Vulcão:erupção,lava;Lava:quente,vulcão;Furacão:vento,Katrina;Tornado:vento,funil;Raio:tempestade,choque;Trovão:barulho,Thor;Relâmpago:clarão,McQueen;Neve:branca,boneco;
      Iceberg:Titanic,gelo;Seca:estiagem,sertão;Enchente:chuva,alagamento;Primavera:flores,estação;Verão:praia,calor;Outono:folhas,estação;Inverno:frio,casaco;Reciclagem:lixo,reaproveitar;
      Poluição:fumaça,sujeira;Dinossauro:réptil,extinto;Continente:África,terra;Oceano:Atlântico,água;Mapa:tesouro,localização;Globo:esfera,emissora;Capital:Brasília,dinheiro;Bandeira:país,mastro;
      Presidente:Brasília,chefe;Governador:estado,político;Prefeito:cidade,político;Eleição:urna,candidato;Urna:voto,eletrônica;Imposto:governo,renda;Moeda:troco,metal;Real:dinheiro,verdadeiro;
      Dólar:americano,dinheiro;Banco:dinheiro,praça;Salário:pagamento,mensal;Aposentadoria:idoso,INSS;Independência:Ipiranga,liberdade;Tiradentes:enforcado,dentista;Cabral:descobridor,1500;Imperador:Pedro,Roma;
      Princesa:castelo,Isabel;Múmia:faixas,Egito;Castelo:princesa,areia;Cavaleiro:armadura,lança;Armadura:metal,proteção;Pirata:tesouro,papagaio;Guerra:soldado,conflito;Paz:branca,tranquilidade;
      Zeus:Olimpo,raio;Cupido:flecha,amor;Sereia:cauda,canto;Unicórnio:chifre,mágico;Saci:cachimbo,perna;Lobisomem:lua,monstro;Lenda:história,folclore;Poesia:rima,versos;
      Dicionário:significado,Aurélio;Biblioteca:livros,silêncio;Museu:arte,exposição;Alfabeto:letras,ABC;Vogal:letra,cinco;Verbo:ação,conjugar;Vírgula:pausa,pontuação;Acento:agudo,circunflexo;
      Matemática:números,cálculo;Triângulo:três,forma;Quadrado:quatro,lados;Círculo:redondo,forma;Cubo:gelo,dado;Divisão:repartir,conta;Tabuada:multiplicar,decorar;Zero:nada,número;
      Dúzia:doze,ovos;Calendário:datas,parede;Internet:rede,navegar;Robô:máquina,metálico;Senha:segredo,acesso;Avião:voar,aeroporto;Telefone:ligação,alô;Rádio:música,estação;
      Roda:redonda,girar`,
    medio: `
      Gravidade:queda,Newton;Átomo:minúsculo,partícula;Pressão:sangue,panela;Oxigênio:respirar,ar;Cobre:fio,metal;Alumínio:lata,papel;Petróleo:preto,combustível;Ácido:azedo,corrosivo;
      Célula:viva,núcleo;Evolução:Darwin,progresso;Anestesia:dormir,cirurgia;Epidemia:surto,contágio;Pandemia:máscara,Covid;Diabetes:açúcar,insulina;Proteína:carne,músculo;Fígado:órgão,álcool;
      Rim:urina,pedra;Intestino:grosso,digestão;Veia:sangue,agulha;Vênus:amor,planeta;Júpiter:gigante,planeta;Saturno:anéis,planeta;Plutão:anão,cachorro;Cometa:cauda,Halley;
      Meteoro:cadente,queda;Satélite:órbita,antena;Eclipse:sombra,Lua;Telescópio:estrelas,lente;Microscópio:laboratório,lente;Astronomia:estrelas,ciência;Astrologia:signos,mapa;Horóscopo:signo,previsão;
      Terremoto:tremor,Richter;Tsunami:onda,Japão;Geada:frio,plantação;Neblina:névoa,visibilidade;Maré:lua,mar;Clima:tempo,tropical;Desmatamento:motosserra,floresta;Ecologia:natureza,ambiente;
      Extinção:dinossauro,sumiço;Bússola:norte,agulha;Fronteira:divisa,países;Passaporte:viagem,documento;Democracia:povo,voto;Deputado:Câmara,político;Senador:Brasília,político;Ministro:governo,Supremo;
      Constituição:lei,1988;Inflação:preços,aumento;Euro:moeda,Alemanha;Escravidão:correntes,abolição;Colombo:América,navegador;Império:Roma,coroa;Cleópatra:Egito,rainha;Gladiador:arena,Coliseu;
      Samurai:espada,Japão;Viking:capacete,nórdico;Mitologia:deuses,grega;Hércules:força,herói;Medusa:cobras,pedra;Labirinto:perdido,saída;Curupira:pés,floresta;Iara:sereia,rio;
      Folclore:lendas,agosto;Einstein:língua,relatividade;Newton:maçã,física;Picasso:pintor,cubismo;Romance:amor,livro;Libras:sinais,surdo;Porcentagem:desconto,cem;Século:cem,anos;
      Década:dez,anos`,
    dificil: `
      Molécula:átomos,química;Elétron:negativo,partícula;Próton:positivo,partícula;Nêutron:núcleo,partícula;Magnetismo:ímã,atração;Inércia:parado,física;Atrito:fricção,contato;Densidade:massa,volume;
      Hidrogênio:água,bomba;Carbono:grafite,elemento;Nitrogênio:gás,líquido;Hélio:balão,voz;Ozônio:camada,buraco;Mercúrio:termômetro,planeta;Chumbo:pesado,metal;Combustão:queima,motor;
      Fotossíntese:planta,luz;Clorofila:verde,folha;Núcleo:centro,átomo;Gene:herança,hereditário;Cromossomo:genética,célula;Fungo:cogumelo,mofo;Antibiótico:remédio,infecção;Penicilina:Fleming,remédio;
      Colesterol:gordura,artéria;Artéria:sangue,entupida;Crânio:cabeça,osso;Fêmur:perna,osso;Neurônio:cérebro,conexão;Hormônio:glândula,adolescência;Urano:gelado,planeta;Netuno:tridente,planeta;
      Galáxia:estrelas,Andrômeda;Asteroide:pedra,espaço;Órbita:volta,espaço;Zodíaco:doze,signos;Orvalho:manhã,gotas;Geleira:gelo,polo;Biodiversidade:espécies,variedade;Fóssil:osso,antigo;
      Mamute:peludo,elefante;Península:Itália,quase;Arquipélago:ilhas,Noronha;Equador:linha,país;Trópico:Capricórnio,linha;Latitude:coordenada,horizontal;Longitude:coordenada,meridiano;Atlas:mapas,livro;
      Embaixada:visto,diplomacia;Ditadura:militar,opressão;Monarquia:rei,governo;República:proclamação,governo;Juros:dívida,cartão;Censo:IBGE,contagem;Abolição:Isabel,1888;Quilombo:Zumbi,refúgio;
      Bandeirante:explorador,paulista;Caravela:navio,português;Colônia:perfume,Portugal;Getúlio:Vargas,presidente;Napoleão:francês,imperador;Esfinge:enigma,Egito;Guilhotina:cabeça,França;Revolução:francesa,mudança;
      Renascimento:arte,Michelangelo;Minotauro:touro,labirinto;Poseidon:mar,tridente;Afrodite:amor,deusa;Boitatá:cobra,fogo;Filosofia:pensar,Sócrates;Sócrates:filósofo,Corinthians;Platão:filósofo,caverna;
      Aristóteles:filósofo,grego;Darwin:evolução,macaco;Galileu:telescópio,Terra;Shakespeare:Romeu,Hamlet;Camões:Lusíadas,poeta;Literatura:livros,arte;Biografia:vida,livro;Enciclopédia:Barsa,conhecimento;
      Consoante:letra,vogal;Adjetivo:qualidade,gramática;Substantivo:nome,gramática;Braille:cego,tato;Geometria:formas,ângulos;Fração:pedaço,dividir;Milênio:mil,anos;Bissexto:fevereiro,quatro;
      Algoritmo:programação,sequência;Imprensa:jornal,Gutenberg;Pólvora:explosão,China` },
  futebol: { nome: "Futebol",
    facil: `
      Gol:rede,comemoração;Pênalti:marca,cobrança;Escanteio:canto,bandeira;Lateral:mãos,linha;Goleiro:luvas,defesa;Zagueiro:defensor,área;Atacante:gols,ofensivo;Artilheiro:goleador,campeonato;
      Capitão:braçadeira,líder;Reserva:banco,suplente;Técnico:treinador,prancheta;Juiz:apito,cartão;Bandeirinha:impedimento,auxiliar;Gandula:bola,beirada;Craque:talento,bola;Falta:infração,apito;
      Barreira:falta,muro;Cartão:amarelo,vermelho;Expulsão:vermelho,chuveiro;Trave:poste,madeira;Rede:gol,pesca;Gramado:verde,campo;Campo:grama,retangular;Estádio:arena,torcida;
      Arquibancada:degraus,torcida;Vestiário:trocar,intervalo;Placar:resultado,números;Ingresso:bilhete,entrada;Torcida:gritos,arquibancada;Torcedor:fanático,time;Vaia:desaprovação,torcida;Hino:clube,cantar;
      Mascote:bicho,símbolo;Escudo:clube,peito;Uniforme:camisa,time;Camisa:número,vestir;Calção:curto,roupa;Meião:canela,comprido;Chuteira:travas,calçado;Luva:goleiro,mão;
      Apito:juiz,sopro;Bola:redonda,chute;Drible:finta,passar;Caneta:pernas,escrever;Chapéu:cobrir,cabeça;Bicicleta:Leônidas,pedal;Carrinho:deslizar,desarme;Embaixadinha:equilibrar,pés;
      Chute:pé,força;Passe:companheiro,toque;Cruzamento:área,rua;Defesa:zaga,goleiro;Ataque:frente,ofensiva;Frango:goleiro,falha;Goleada:muitos,placar;Empate:igual,placar;
      Virada:reação,resultado;Vitória:ganhar,três;Derrota:perder,tristeza;Intervalo:quinze,pausa;Substituição:troca,placa;Treino:preparação,coletivo;Campeonato:torneio,pontos;Copa:mundo,quatro;
      Clássico:rival,jogo;Final:taça,último;Líder:primeiro,tabela;Vice:segundo,quase;Campeão:taça,primeiro;Taça:levantar,troféu;Troféu:prêmio,estante;Mundial:planeta,clubes;
      Seleção:amarelinha,Brasil;VAR:vídeo,revisão;Narrador:voz,televisão;Figurinha:álbum,colar;Pelada:amigos,informal;Maracanã:Rio,estádio;Pelé:rei,Santos;Garrincha:pernas,Botafogo;
      Zico:Flamengo,galinho;Romário:baixinho,1994;Ronaldo:fenômeno,2002;Ronaldinho:bruxo,sorriso;Neymar:Santos,cabelo;Kaká:Milan,evangélico;Felipão:bigode,treinador;Tite:treinador,gaúcho;
      Marta:rainha,feminino;Messi:argentino,canhoto;Maradona:argentino,Napoli;Mbappé:francês,veloz;Flamengo:Gávea,urubu;Fluminense:tricolor,Laranjeiras;Vasco:cruz,português;Botafogo:estrela,alvinegro;
      Corinthians:timão,Fiel;Palmeiras:verde,porco;Santos:peixe,Pelé;Grêmio:gaúcho,tricolor;Cruzeiro:raposa,mineiro;Bahia:tricolor,Salvador;Barcelona:catalão,Messi`,
    medio: `
      Impedimento:bandeirinha,linha;Centroavante:nove,área;Ponta:velocidade,extremo;Massagista:músculos,maca;Presidente:clube,cartola;Árbitro:apito,regras;Camarote:VIP,estádio;Catraca:entrada,girar;
      Cabeceio:testa,aéreo;Pedalada:Robinho,drible;Peixinho:mergulho,cabeça;Assistência:passe,gol;Lançamento:longo,foguete;Tabela:parceria,classificação;Toque:leve,passe;Prorrogação:extra,trinta;
      Escalação:onze,lista;Aquecimento:antes,corrida;Lesão:joelho,machucado;Câimbra:perna,dor;Contratação:reforço,assinatura;Transferência:venda,clube;Empréstimo:temporário,banco;Reforço:contratação,novo;
      Torneio:competição,mata;Decisão:final,título;Semifinal:quatro,antes;Rebaixamento:segundona,queda;Pentacampeão:cinco,Brasil;Título:conquista,campeão;Libertadores:América,continental;Brasileirão:nacional,série;
      Amarelinha:Brasil,calçada;FIFA:entidade,videogame;Repórter:microfone,campo;Bolão:apostas,palpite;Racha:amigos,pelada;Futsal:quadra,salão;Totó:mesa,bonecos;Rivaldo:canhoto,2002;
      Cafu:capitão,lateral;Bebeto:berço,1994;Taffarel:goleiro,1994;Marcos:goleiro,Palmeiras;Rogério:goleiro,artilheiro;Adriano:imperador,Flamengo;Robinho:pedaladas,Santos;Zagallo:treze,treinador;
      Vini:Madrid,dança;Internacional:colorado,gaúcho;Atlético:galo,mineiro;Sport:leão,Recife;Ceará:vozão,alvinegro;Fortaleza:leão,Pici;Chelsea:Londres,azul;Liverpool:Beatles,vermelho`,
    dificil: `
      Volante:marcador,carro;Líbero:defesa,sobra;Ala:lado,corredor;Meia:criação,pé;Titular:onze,começa;Auxiliar:ajudante,assistente;Preparador:físico,treino;Olheiro:talentos,observador;
      Empresário:contrato,negócios;Cartola:dirigente,chapéu;Perneta:ruim,desajeitado;Veterano:experiente,idade;Revelação:jovem,promessa;Advertência:amarelo,aviso;Simulação:fingir,queda;Travessão:horizontal,gol;
      Arena:estádio,moderna;Túnel:entrada,jogadores;Alambrado:cerca,torcida;Refletor:luz,noite;Cambista:ingresso,ilegal;Bilheteria:ingressos,guichê;Bandeirão:torcida,pano;Caneleira:proteção,perna;
      Braçadeira:capitão,braço;Colete:treino,reservas;Finta:drible,enganar;Lençol:chapéu,cama;Voleio:ar,chute;Elástico:Rivellino,drible;Cavadinha:pênalti,sutil;Paradinha:pênalti,Pelé;
      Trivela:efeito,chute;Bicuda:bico,chute;Domínio:controle,bola;Matada:peito,controle;Desarme:roubar,bola;Marcação:adversário,individual;Contragolpe:rápido,resposta;Retranca:defensiva,fechada;
      Rebote:sobra,volta;Acréscimos:minutos,final;Esquema:tático,formação;Tática:estratégia,prancheta;Coletivo:treino,ônibus;Concentração:hotel,foco;Contusão:lesão,machucado;Peneira:teste,garotos;
      Base:juniores,formação;Rescisão:contrato,fim;Eliminatórias:vaga,Copa;Amistoso:treino,seleção;Oitavas:dezesseis,fase;Quartas:oito,fase;Acesso:subir,divisão;Lanterna:último,luz;
      Champions:Europa,liga;Eurocopa:Europa,seleções;Recopa:campeões,duelo;Estadual:Carioca,regional;Canarinho:seleção,amarelo;Hexa:seis,sonho;CBF:confederação,Brasil;Comentarista:opinião,televisão;
      Várzea:amador,bairro;Society:sintético,sete;Mineirão:Belo,estádio;Morumbi:tricolor,estádio;Pacaembu:Paulo,estádio;Wembley:Londres,estádio;Bombonera:Boca,estádio;Dida:goleiro,Milan;
      Dunga:capitão,anão;Tostão:mineiro,1970;Rivellino:bigode,elástico;Jairzinho:furacão,1970;Gérson:canhotinha,1970;Falcão:Roma,futsal;Careca:Napoli,cabelo;Edmundo:animal,Vasco;
      Telê:treinador,1982;Cristiane:feminino,atacante;Formiga:feminino,inseto;Endrick:Palmeiras,jovem;Zidane:careca,francês;Beckham:inglês,falta;Cruyff:holandês,laranja;Platini:francês,dirigente;
      Beckenbauer:alemão,kaiser;Buffon:goleiro,italiano;Iniesta:espanhol,2010;Modric:croata,Madrid;Haaland:norueguês,artilheiro;Lewandowski:polonês,atacante;Suárez:mordida,uruguaio;Náutico:timbu,Recife;
      Coritiba:coxa,Paraná;Goiás:esmeraldino,periquito;Chapecoense:avião,catarinense;Guarani:Campinas,bugre;Portuguesa:lusa,Canindé;Bragantino:touro,interior;Milan:italiano,rossonero;Juventus:italiano,zebra;
      Arsenal:Londres,canhão;Bayern:Munique,alemão;Ajax:holandês,Amsterdã;Benfica:Lisboa,águia;Porto:dragão,português` },
  animais: { nome: "Animais",
    facil: `
      Elefante:tromba,enorme;Girafa:pescoço,manchas;Tigre:listras,felino;Leopardo:manchas,felino;Onça:pintada,Pantanal;Macaco:banana,galho;Gorila:peito,forte;Zebra:listras,preto;
      Rinoceronte:chifre,pesado;Hipopótamo:água,boca;Camelo:corcovas,deserto;Canguru:bolsa,pulo;Coala:eucalipto,Austrália;Urso:mel,hibernar;Panda:bambu,China;Lobo:uivo,matilha;
      Raposa:esperta,ruiva;Tatu:casco,buraco;Capivara:roedor,rio;Preguiça:lenta,galho;Gambá:fedor,noturno;Esquilo:nozes,cauda;Morcego:noite,sangue;Rato:queijo,esgoto;
      Hamster:roda,gaiola;Coelho:Páscoa,cenoura;Cachorro:latido,amigo;Gato:miado,bigode;Cavalo:galope,sela;Pônei:pequeno,cavalo;Burro:orelhas,teimoso;Vaca:leite,mugido;
      Boi:chifre,carne;Touro:tourada,bravo;Bezerro:filhote,mama;Cabra:leite,montanha;Bode:barba,chifre;Ovelha:lã,rebanho;Porco:lama,bacon;Galinha:ovo,granja;
      Galo:crista,madrugada;Pinto:amarelo,filhote;Peru:Natal,ceia;Pato:lagoa,quá;Ganso:pescoço,grasna;Cisne:elegante,lago;Pombo:praça,correio;Papagaio:falar,verde;
      Arara:colorida,azul;Tucano:bico,colorido;Coruja:noite,sabedoria;Águia:careca,visão;Urubu:carniça,preto;Avestruz:cabeça,corre;Pavão:cauda,colorido;Flamingo:rosa,perna;
      Gaivota:praia,ave;Pinguim:gelo,desajeitado;Jacaré:couro,lagoa;Crocodilo:lágrimas,Nilo;Cobra:veneno,rasteja;Lagartixa:parede,rabo;Camaleão:cor,disfarce;Tartaruga:casco,lenta;
      Sapo:príncipe,brejo;Tubarão:dentes,barbatana;Golfinho:Flipper,inteligente;Baleia:gigante,esguicho;Foca:bigode,palmas;Polvo:tentáculos,oito;Lula:tentáculos,presidente;Piranha:dentes,rio;
      Sardinha:lata,cardume;Caranguejo:mangue,lado;Lagosta:caro,crustáceo;Camarão:rosa,cabeça;Caracol:espiral,casa;Minhoca:terra,isca;Borboleta:asas,casulo;Lagarta:folha,transformação;
      Abelha:mel,ferrão;Formiga:açúcar,fila;Cupim:madeira,destruidor;Barata:chinelo,nojo;Mosca:sopa,zumbido;Mosquito:picada,dengue;Joaninha:bolinhas,vermelha;Grilo:canto,noite;
      Pulga:cachorro,salto;Piolho:cabelo,lêndea;Aranha:teia,oito;Escorpião:ferrão,signo;Poodle:cacheado,madame`,
    medio: `
      Guepardo:veloz,felino;Pantera:negra,felino;Puma:tênis,felino;Hiena:risada,carniça;Chimpanzé:inteligente,primata;Orangotango:ruivo,primata;Búfalo:mozarela,chifres;Antílope:chifres,veloz;
      Dromedário:corcova,deserto;Lhama:cuspe,Peru;Alce:galhada,Canadá;Rena:trenó,Noel;Veado:galhada,floresta;Tamanduá:formigas,língua;Paca:roedor,mata;Lontra:rio,brincalhona;
      Suricato:vigia,Timão;Ouriço:espinhos,enrola;Ratazana:esgoto,enorme;Camundongo:laboratório,pequeno;Égua:potro,fêmea;Potro:filhote,cavalo;Mula:teimosa,cruzamento;Jumento:nordeste,carga;
      Carneiro:lã,chifre;Leitão:filhote,assado;Javali:selvagem,presas;Codorna:ovinhos,pequena;Pardal:rua,passarinho;Canário:amarelo,canto;Periquito:verde,gaiola;Maritaca:barulhenta,verde;
      Sabiá:palmeiras,canto;Andorinha:verão,migração;Falcão:veloz,rapina;Gavião:rapina,Corinthians;Corvo:preto,agouro;Ema:pampa,corre;Garça:branca,pescoço;Jiboia:aperta,cobra;
      Sucuri:gigante,rio;Cascavel:chocalho,veneno;Naja:capelo,flauta;Lagarto:réptil,sol;Calango:sertão,lagarto;Iguana:verde,réptil;Perereca:gruda,pula;Rã:lagoa,coxa;
      Boto:encantado,Amazônia;Orca:assassina,Willy;Arraia:ferrão,achatada;Tilápia:açude,filé;Bagre:bigode,peixe;Salmão:rosa,sushi;Atum:lata,peixe;Bacalhau:Noruega,Páscoa;
      Siri:praia,pinça;Ostra:pérola,concha;Lesma:gosma,lenta;Sanguessuga:vampira,chupa;Zangão:colmeia,macho;Vespa:ferroada,moto;Marimbondo:ferroada,caixa;Pernilongo:zumbido,noite;
      Muriçoca:picada,zumbido;Besouro:casca,inseto;Cigarra:canto,verão;Gafanhoto:plantação,pula;Carrapato:gruda,boi;Centopeia:pernas,cem;Labrador:dócil,guia;Rottweiler:bravo,guarda;
      Dálmata:manchas,101;Pitbull:mandíbula,forte`,
    dificil: `
      Jaguatirica:felino,pequeno;Lince:felino,visão;Babuíno:primata,colorido;Bugio:barulho,macaco;Sagui:pequeno,macaco;Lêmure:Madagascar,cauda;Bisão:peludo,americano;Gnu:migração,savana;
      Gazela:ágil,savana;Alpaca:lã,Andes;Cervo:galhada,Pantanal;Vombate:Austrália,toca;Ornitorrinco:bico,ovo;Equidna:espinhos,Austrália;Coiote:uivo,deserto;Chacal:carniça,canino;
      Dingo:Austrália,canino;Anta:burra,floresta;Cutia:roedor,sementes;Preá:roedor,sertão;Quati:focinho,bando;Guaxinim:máscara,lixo;Cangambá:fedor,listra;Saruê:gambá,noturno;
      Castor:represa,dentes;Marmota:toca,hibernar;Ariranha:rio,Pantanal;Texugo:toca,listras;Furão:comprido,pet;Doninha:comprida,pequena;Mangusto:cobra,caçador;Toupeira:cega,túnel;
      Chinchila:macia,roedor;Lebre:tartaruga,veloz;Cabrito:filhote,pula;Marreco:lagoa,pequeno;Rolinha:pequena,pomba;Calopsita:topete,bochecha;Curió:canto,gaiola;Pintassilgo:canto,amarelo;
      Condor:Andes,asas;Carcará:sertão,rapina;Gralha:azul,pinhão;Seriema:cerrado,canto;Tuiuiú:Pantanal,ave;Pelicano:bico,papo;Albatroz:asas,oceano;Jararaca:veneno,sogra;
      Píton:enorme,serpente;Víbora:veneno,serpente;Teiú:lagarto,ovos;Jabuti:casco,terra;Cágado:casco,água;Girino:filhote,sapo;Salamandra:anfíbio,cauda;Morsa:presas,gelo;
      Enguia:elétrica,comprida;Moreia:toca,mordida;Tambaqui:Amazônia,peixe;Pirarucu:gigante,Amazônia;Dourado:rio,peixe;Traíra:traidora,peixe;Lambari:pequeno,isca;Robalo:mar,peixe;
      Baiacu:incha,veneno;Mexilhão:concha,pedra;Marisco:concha,praia;Caramujo:concha,lento;Mariposa:luz,noite;Saúva:cortadeira,formigueiro;Borrachudo:picada,cachoeira;Escaravelho:Egito,besouro;
      Libélula:helicóptero,lagoa;Percevejo:cama,fedor;Traça:roupa,buraco;Tarântula:peluda,aranha;Lacraia:pernas,peçonhenta;Buldogue:enrugado,baixinho;Pinscher:nervoso,pequeno;Siamês:gato,olhos;
      Persa:gato,peludo` },
  comidas: { nome: "Comidas e bebidas",
    facil: `
      Feijoada:porco,sábado;Brigadeiro:festa,granulado;Beijinho:coco,festa;Coxinha:frango,salgado;Acarajé:dendê,baiana;Tapioca:goma,recheio;Pamonha:milho,palha;Canjica:milho,junina;
      Cuscuz:milho,nordeste;Farofa:farinha,churrasco;Farinha:mandioca,pó;Paçoca:amendoim,junina;Churrasco:brasa,domingo;Picanha:gordura,corte;Linguiça:churrasco,toscana;Salsicha:enlatada,lata;
      Bacon:defumado,porco;Presunto:fatias,misto;Mortadela:sanduíche,Mercadão;Bife:frigideira,acebolado;Hambúrguer:pão,carne;Lasanha:camadas,massa;Macarrão:espaguete,molho;Pizza:fatia,mussarela;
      Esfirra:árabe,aberta;Pastel:feira,fritura;Empada:palmito,massinha;Panqueca:enrolada,massa;Omelete:ovos,frigideira;Ovo:casca,gema;Sushi:japonês,alga;Sopa:colher,quente;
      Salada:alface,dieta;Maionese:batata,ovo;Purê:amassada,batata;Arroz:feijão,branco;Feijão:arroz,caroço;Milho:espiga,pipoca;Pipoca:cinema,estoura;Amendoim:casca,bar;
      Pão:padaria,francês;Torrada:crocante,manteiga;Sanduíche:lanche,recheio;Biscoito:polvilho,pacote;Bolacha:recheada,pacote;Bolo:aniversário,vela;Torta:fatia,confeitaria;Panetone:Natal,frutas;
      Sonho:padaria,creme;Churros:canela,Espanha;Pudim:calda,furinhos;Gelatina:treme,colorida;Sorvete:casquinha,gelado;Picolé:palito,gelado;Chocolate:cacau,Páscoa;Bombom:caixa,recheio;
      Cocada:coco,tabuleiro;Rapadura:cana,dura;Goiabada:Romeu,cascão;Pirulito:palito,chupar;Chiclete:mascar,bola;Bala:papel,chupar;Mingau:colher,bebê;Leite:vaca,branco;
      Queijo:minas,rato;Requeijão:copo,cremoso;Manteiga:pão,derrete;Margarina:pão,vegetal;Iogurte:pote,morango;Ketchup:vermelho,batata;Mostarda:amarela,molho;Molho:tomate,macarrão;
      Azeite:oliva,salada;Óleo:fritar,soja;Sal:mar,tempero;Açúcar:doce,café;Pimenta:arde,vermelha;Canela:perna,pau;Alho:vampiro,dente;Cebola:chorar,camadas;
      Tomate:vermelho,molho;Alface:folha,salada;Couve:feijoada,folha;Cenoura:coelho,laranja;Beterraba:roxa,raiz;Batata:frita,purê;Mandioca:raiz,aipim;Abóbora:Halloween,laranja;
      Quiabo:baba,verde;Pepino:picles,verde;Pimentão:recheado,colorido;Azeitona:caroço,pizza;Banana:macaco,amarela;Maçã:Eva,vermelha;Pera:fruta,verde;Uva:cacho,vinho;
      Morango:vermelho,sementinhas;Laranja:suco,cor;Limão:azedo,caipirinha;Abacaxi:coroa,problema;Manga:camisa,fiapo;Mamão:papaia,sementes;Melancia:verde,vermelha;Melão:amarelo,Mossoró;
      Goiaba:bicho,vermelha;Maracujá:calmante,azedo;Caju:castanha,nordeste;Acerola:vitamina,vermelha;Jabuticaba:tronco,preta;Jaca:grudenta,enorme;Abacate:caroço,verde;Coco:água,praia;
      Cereja:bolo,vermelha;Açaí:roxo,tigela;Guaraná:refrigerante,Amazônia;Café:acordar,preto;Chá:xícara,camomila;Suco:fruta,copo;Limonada:refresco,azeda;Refrigerante:gás,garrafa;
      Cerveja:gelada,bar;Vinho:uva,taça;Caipirinha:limão,brasileira;Água:sede,transparente`,
    medio: `
      Moqueca:peixe,panela;Beiju:mandioca,goma;Curau:milho,creme;Polenta:fubá,italiana;Angu:fubá,mineiro;Pirão:caldo,peixe;Vatapá:camarão,baiano;Buchada:bode,estômago;
      Mocotó:pata,caldo;Escondidinho:purê,carne;Costela:osso,barbecue;Torresmo:porco,crocante;Salame:fatias,embutido;Filé:nobre,corte;Almôndega:bolinha,carne;Estrogonofe:champignon,creme;
      Espaguete:fios,massa;Nhoque:batata,29;Quibe:árabe,trigo;Empadão:torta,frango;Croquete:salgado,carne;Bolinho:frito,chuva;Crepe:francês,recheio;Taco:México,apimentado;
      Canja:galinha,doente;Caldo:quente,feijão;Ervilha:verde,lata;Grão:bico,café;Soja:óleo,vegetariano;Castanha:caju,Natal;Noz:casca,Natal;Croissant:França,folhado;
      Rabanada:Natal,canela;Donut:rosquinha,Homer;Quindim:amarelo,coco;Mousse:maracujá,aerada;Pavê:camadas,piada;Trufa:chocolate,recheio;Suspiro:clara,merengue;Geleia:pão,fruta;
      Jujuba:açucarada,colorida;Caramelo:açúcar,mastigar;Granola:cereal,saudável;Aveia:mingau,cereal;Mussarela:pizza,queijo;Parmesão:ralado,queijo;Catupiry:pizza,cremoso;Coalho:espeto,praia;
      Vinagre:azedo,salada;Cravo:especiaria,flor;Orégano:pizza,erva;Coentro:polêmico,erva;Salsinha:erva,tempero;Cebolinha:Mônica,verde;Gengibre:raiz,quentão;Baunilha:essência,sorvete;
      Agrião:folha,xarope;Repolho:roxo,cabeça;Espinafre:Popeye,folha;Brócolis:arvorezinha,verde;Inhame:raiz,dengue;Abobrinha:verde,bobagem;Chuchu:insosso,verde;Berinjela:roxa,legume;
      Palmito:palmeira,empada;Cogumelo:Mário,champignon;Tangerina:gomos,casca;Mexerica:cheiro,gomos;Cajá:amarelo,suco;Umbu:sertão,azedo;Graviola:branca,espinhos;Pitanga:gomos,vermelha;
      Carambola:estrela,amarela;Kiwi:peludo,verde;Pêssego:aveludado,calda;Ameixa:seca,intestino;Figo:Natal,roxo;Caqui:laranja,amarra;Cacau:chocolate,Ilhéus;Cappuccino:espuma,canela;
      Chimarrão:cuia,gaúcho;Champanhe:estourar,réveillon;Cachaça:cana,pinga;Quentão:junina,gengibre;Vodca:Rússia,bebida`,
    dificil: `
      Cajuzinho:amendoim,festa;Abará:folha,baiana;Mungunzá:milho,nordeste;Caruru:quiabo,baiano;Bobó:mandioca,camarão;Tacacá:tucupi,Pará;Maniçoba:folha,Pará;Sarapatel:miúdos,sangue;
      Rabada:boi,agrião;Dobradinha:bucho,feijão;Barreado:Paraná,carne;Galinhada:arroz,Goiás;Maminha:corte,boi;Alcatra:corte,boi;Cupim:boi,corcova;Ravióli:recheio,massa;
      Capelete:chapeuzinho,sopa;Calzone:fechada,pizza;Risole:salgado,frito;Sashimi:cru,japonês;Temaki:cone,japonês;Yakisoba:chinês,macarrão;Rolinho:primavera,chinês;Paella:Espanha,frutos;
      Burrito:México,enrolado;Guacamole:abacate,México;Risoto:italiano,cremoso;Avelã:Nutella,castanha;Pistache:verde,castanha;Amêndoa:olhos,castanha;Bisnaguinha:lanche,macio;Baguete:França,comprido;
      Broa:fubá,pão;Rosca:trançada,doce;Waffle:quadradinhos,mel;Sundae:calda,gelado;Melado:cana,grosso;Marmelada:doce,trapaça;Marshmallow:fogueira,macio;Ricota:branca,light;
      Coalhada:azeda,leite;Nata:creme,leite;Chantili:creme,morango;Dendê:Bahia,óleo;Manjericão:pesto,erva;Alecrim:dourado,erva;Louro:folha,papagaio;Colorau:vermelho,pó;
      Cominho:tempero,feijão;Açafrão:amarelo,Goiás;Rúcula:amarga,folha;Rabanete:raiz,vermelho;Nabo:raiz,branco;Cará:raiz,branco;Maxixe:nordeste,dança;Jiló:amargo,verde;
      Siriguela:nordeste,vermelha;Pinha:gomos,sementes;Jambo:rosa,moreno;Jenipapo:tinta,licor;Tamarindo:azedo,vagem;Framboesa:vermelha,frutinha;Amora:roxa,silvestre;Romã:sementes,réveillon;
      Lichia:casquinha,branca;Cupuaçu:Amazônia,creme;Tereré:gelado,Paraguai;Chope:bar,espuma;Batida:coco,acidente;Licor:doce,cálice;Uísque:Escócia,gelo;Tequila:México,limão;
      Rum:pirata,Cuba` },
  filmes: { nome: "Filmes e TV",
    facil: `
      Cinema:pipoca,telona;Novela:capítulo,Globo;Série:temporada,episódio;Filme:cinema,assistir;Desenho:animado,criança;Comédia:risada,gênero;Terror:medo,gênero;Ator:papel,atuar;
      Atriz:papel,Oscar;Diretor:comanda,escola;Vilão:malvado,novela;Mocinha:novela,boazinha;Herói:salvar,capa;Elenco:atores,time;Cena:gravação,crime;Maquiagem:rosto,batom;
      Câmera:filmar,foto;Trailer:prévia,cinema;Legenda:texto,tradução;Ingresso:entrada,bilhete;Poltrona:sentar,cinema;Telão:enorme,projeção;Oscar:estatueta,prêmio;Fã:ídolo,grito;
      Autógrafo:assinatura,famoso;Entrevista:perguntas,emprego;Plateia:aplausos,público;Apresentador:microfone,programa;Telejornal:notícias,Bonner;Propaganda:anúncio,venda;Canal:televisão,Panamá;Controle:remoto,botões;
      Netflix:assinatura,maratona;Globo:emissora,planeta;Episódio:série,parte;Paredão:eliminação,BBB;Titanic:navio,iceberg;Avatar:azul,Pandora;Tubarão:mar,suspense;Rocky:boxe,escadaria;
      Drácula:vampiro,capa;Frankenstein:monstro,parafusos;Zumbi:morto,cérebro;Vampiro:sangue,alho;Fantasma:lençol,assombração;Múmia:faixas,Egito;Chucky:boneco,assassino;Annabelle:boneca,terror;
      Godzilla:Japão,monstro;Batman:morcego,Gotham;Superman:capa,Krypton;Robin:parceiro,Hood;Coringa:palhaço,Gotham;Hulk:verde,raiva;Thor:martelo,trovão;Flash:velocidade,raio;
      Vingadores:heróis,equipe;Shrek:ogro,pântano;Fiona:princesa,ogra;Frozen:gelo,irmãs;Elsa:gelo,rainha;Olaf:neve,cenoura;Moana:oceano,ilha;Rapunzel:tranças,torre;
      Cinderela:sapatinho,abóbora;Aladdin:lâmpada,tapete;Gênio:desejos,lâmpada;Simba:leão,rei;Timão:suricato,Pumba;Pumba:javali,Timão;Bambi:veadinho,floresta;Dumbo:elefante,orelhas;
      Pinóquio:mentira,nariz;Nemo:peixe,procurando;Dory:esquecida,azul;Woody:cowboy,brinquedo;Buzz:infinito,astronauta;Carros:corrida,McQueen;Minions:amarelos,banana;Mickey:rato,Disney;
      Minnie:laço,Disney;Pateta:Disney,atrapalhado;Donald:pato,Disney;Popeye:espinafre,marinheiro;Garfield:lasanha,laranja;Snoopy:beagle,casinha;Pernalonga:cenoura,velhinho;Smurfs:azuis,cogumelo;
      Simpsons:amarelos,Homer;Homer:rosquinha,careca;Bart:skate,Simpsons;Pokémon:Pikachu,capturar;Pikachu:amarelo,elétrico;Naruto:ninja,raposa;Teletubbies:sol,coloridos;Chaves:barril,vila;
      Chapolin:marreta,vermelho;Quiko:bochechas,marinheiro;Chiquinha:sardas,óculos;Mônica:coelho,dentuça;Cebolinha:planos,fala;Cascão:banho,sujo;Magali:melancia,comilona;Carrossel:escola,Cirilo;
      Zorro:máscara,espada;Tarzan:selva,cipó;Barbie:boneca,rosa;Didi:trapalhão,Renato;Mussum:samba,trapalhão;Xuxa:rainha,baixinhos;Faustão:domingo,videocassetadas`,
    medio: `
      Documentário:real,informativo;Drama:choro,gênero;Suspense:tensão,gênero;Aventura:emoção,gênero;Musical:cantando,Broadway;Dublê:perigo,substituto;Protagonista:principal,herói;Galã:bonito,novela;
      Figurino:roupas,personagem;Cenário:fundo,palco;Estúdio:gravação,isolado;Estreia:primeira,lançamento;Bilheteria:ingresso,sucesso;Comercial:propaganda,intervalo;Audiência:Ibope,juiz;Antena:sinal,telhado;
      Temporada:série,verão;Spoiler:estragar,final;Reality:câmeras,confinamento;Matrix:pílula,Neo;Gladiador:arena,Maximus;Rambo:faixa,Stallone;Crepúsculo:vampiro,Bella;Alien:espaço,monstro;
      Transformers:carros,robôs;Pinguim:vilão,Batman;Thanos:joias,estalo;Wolverine:garras,mutante;Deadpool:mercenário,vermelho;Aquaman:oceano,tridente;Groot:árvore,galáxia;Burro:falante,Shrek;
      Mulan:China,guerreira;Ariel:sereia,sabão;Mufasa:leão,pai;Scar:leão,vilão;Ratatouille:rato,cozinheiro;Encanto:Colômbia,Mirabel;Zootopia:animais,coelha;Madagascar:zoológico,pinguins;
      Pluto:cachorro,Disney;Frajola:gato,passarinho;Flintstones:pedra,Fred;Goku:Kamehameha,saiyajin;Barney:dinossauro,roxo;Emília:boneca,sítio;Cuca:jacaré,sítio;Friends:sofá,amigos;
      Vikings:Ragnar,machado;Sherlock:lupa,Watson;Hermione:bruxa,inteligente;Yoda:verde,mestre;Chaplin:bengala,mudo;Angélica:táxi,Huck;Eliana:dedinhos,domingo;Gugu:banheira,domingo;
      Ratinho:bigode,SBT;Hebe:selinho,sofá;Chacrinha:buzina,bacalhau;Carminha:Nina,lixão;Nazaré:tesoura,escada;Pantanal:Juma,onça`,
    dificil: `
      Faroeste:cowboy,duelo;Ficção:científica,imaginação;Curta:pequeno,filme;Produtor:dinheiro,filme;Roteirista:escreve,história;Figurante:fundo,cena;Coadjuvante:secundário,elenco;Roteiro:texto,viagem;
      Claquete:ação,gravando;Holofote:luz,palco;Dublagem:voz,tradução;Cannes:festival,França;Paparazzi:fotógrafo,famosos;Auditório:plateia,programa;Streaming:Netflix,assinatura;Minissérie:curta,capítulos;
      Remake:refilmagem,versão;Psicose:chuveiro,Hitchcock;Ghost:fantasma,argila;Predador:selva,caçador;Robocop:policial,máquina;Terminator:exterminador,robô;Loki:irmão,trapaça;Magneto:metal,mutante;
      Venom:língua,simbionte;Jasmine:princesa,tigre;Gru:malvado,careca;Patolino:cuspe,preto;Taz:redemoinho,Tasmânia;Jetsons:futuro,família;Gasparzinho:fantasminha,camarada;Cirilo:Carrossel,apaixonado;
      Lost:ilha,avião;Gandalf:mago,cajado;Gollum:anel,precioso;Hobbit:anel,baixinho;Dumbledore:Hogwarts,barba;Voldemort:nariz,Potter;Jedi:sabre,força;Chewbacca:peludo,Solo;
      Mazzaropi:Jeca,caipira;Dedé:trapalhão,careca;Zacarias:peruca,trapalhão;Datena:Brasil,urgente;Bonner:jornal,noite;Marinete:diarista,Cláudia;Odete:maionese,Roitman;Sinhozinho:Malta,pulseira;
      Juma:onça,Pantanal;Tieta:agreste,cabra;Bacurau:sertão,pássaro` },
  musica: { nome: "Música e gospel",
    facil: `
      Violão:cordas,madeira;Guitarra:elétrica,rock;Bateria:baquetas,celular;Piano:teclas,cauda;Teclado:instrumento,computador;Sanfona:forró,Gonzaga;Violino:arco,cordas;Harpa:anjo,cordas;
      Flauta:sopro,doce;Gaita:boca,sopro;Pandeiro:samba,platinelas;Tambor:batuque,couro;Triângulo:forró,metal;Chocalho:sacudir,bebê;Berimbau:capoeira,arame;Prato:bateria,comida;
      Corda:violão,pular;Nota:dó,prova;Ritmo:batida,dança;Letra:canção,alfabeto;Refrão:repete,chiclete;Rima:versos,poeta;Solo:sozinho,guitarra;Dueto:dois,cantar;
      Trio:três,elétrico;Banda:grupo,rock;Orquestra:maestro,sinfonia;Maestro:regência,batuta;Cantor:voz,microfone;Baterista:baquetas,banda;Microfone:voz,karaokê;Fone:ouvido,cabo;
      Caixa:som,papelão;Disco:redondo,vinil;Fita:cassete,presente;Rádio:sintonia,estação;Spotify:streaming,verde;Karaokê:cantar,Japão;Videoclipe:gravação,MTV;Álbum:faixas,figurinhas;
      Show:palco,ingresso;Festival:palcos,vários;Palco:teatro,luzes;Aplauso:palmas,plateia;Assobio:lábios,chamar;Serenata:janela,romântica;Samba:carnaval,Rio;Pagode:mesa,Raça;
      Forró:nordeste,sanfona;Frevo:sombrinha,Pernambuco;Axé:Bahia,trio;Sertanejo:dupla,chapéu;Funk:Rio,batidão;Rap:rima,protesto;Rock:guitarra,pesado;Reggae:Jamaica,Marley;
      Pop:popular,Madonna;Eletrônica:DJ,festa;Tango:Argentina,rosa;Valsa:debutante,Viena;Marchinha:carnaval,antiga;Carnaval:fevereiro,fantasia;Caetano:baiano,leãozinho;Tim:Maia,síndico;
      Raul:Seixas,maluco;Anitta:Envolver,carioca;Ludmilla:funk,carioca;Ivete:Sangalo,poeira;Safadão:Wesley,cabelão;Alok:DJ,brasileiro;Marília:sofrência,goiana;Madonna:rainha,Vogue;
      Beyoncé:abelha,diva;Shakira:quadril,Colômbia;Beatles:Liverpool,quatro;Elvis:Presley,topete;Mozart:Áustria,prodígio;Beethoven:surdo,cachorro;Louvor:adoração,igreja;Adoração:louvor,joelhos;
      Gospel:evangélico,estilo;Coral:vozes,mar;Hino:pátria,igreja;Cassiane:gospel,graus;Fernandinho:gospel,pop;Aleluia:Handel,glória;Aline:Barros,gospel`,
    medio: `
      Baixo:grave,cordas;Viola:caipira,cordas;Cavaquinho:samba,pequeno;Saxofone:jazz,sopro;Trompete:sopro,metal;Tamborim:samba,pequeno;Surdo:samba,grave;Cuíca:samba,gemido;
      Zabumba:forró,grave;Atabaque:couro,terreiro;Baqueta:bateria,bastão;Palheta:guitarra,dedo;Melodia:canção,assobiar;Harmonia:acordes,equilíbrio;Verso:poema,linha;Tom:cor,Jobim;
      Agudo:fino,som;Grave:grosso,som;Afinação:ajuste,instrumento;Guitarrista:solo,banda;Pianista:teclas,clássico;Sanfoneiro:forró,nordeste;Violeiro:caipira,moda;Compositor:criar,canção;
      Vocalista:frente,banda;Amplificador:guitarra,potência;Vinil:disco,agulha;Playlist:lista,Spotify;Turnê:cidades,shows;Camarim:artista,espelho;Bis:repetir,chocolate;Choro:Pixinguinha,lágrimas;
      Baião:Gonzaga,nordeste;Xote:forró,lento;Ciranda:roda,Itamaracá;Lambada:Kaoma,sensual;Arrocha:sofrência,Bahia;Brega:Rossi,cafona;Piseiro:paredão,teclado;Punk:moicano,rebelde;
      Metal:pesado,cabeludos;Jazz:Orleans,improviso;Blues:triste,guitarra;Country:cowboy,Nashville;Salsa:Cuba,dança;Bolero:romântico,Ravel;Ópera:lírico,teatro;Discoteca:globo,setenta;
      Pixinguinha:Carinhoso,choro;Gil:baiano,ministro;Djavan:Alagoas,Oceano;Gal:baiana,Costa;Bethânia:baiana,irmã;Elis:Regina,gaúcha;Cazuza:Barão,exagerado;Alcione:marrom,Maranhão;
      Titãs:Epitáfio,banda;Skank:mineiros,banda;Iza:Dona,carioca;Rihanna:Barbados,umbrella;Adele:Hello,britânica;Queen:Freddie,rainha;Playback:gravado,fingir;Damares:gospel,sabor;
      Raridade:gospel,Anderson`,
    dificil: `
      Órgão:igreja,tubos;Violoncelo:arco,sentado;Bandolim:choro,cordas;Banjo:country,redondo;Ukulele:Havaí,pequeno;Clarinete:sopro,orquestra;Trombone:sopro,vara;Tuba:sopro,enorme;
      Oboé:sopro,palheta;Agogô:metal,duplo;Bongô:tambores,Cuba;Xilofone:teclas,baquetas;Castanhola:Espanha,dedos;Batuta:maestro,varinha;Diapasão:afinar,lá;Metrônomo:tempo,marcação;
      Partitura:notas,papel;Clave:sol,símbolo;Bemol:semitom,abaixo;Sustenido:semitom,hashtag;Acorde:notas,violão;Escala:notas,degraus;Compasso:tempo,círculo;Estrofe:versos,parte;
      Improviso:hora,jazz;Quarteto:quatro,grupo;Regente:coral,comanda;Intérprete:voz,tradutor;Tenor:Pavarotti,voz;Soprano:aguda,ópera;Barítono:voz,média;Falsete:agudo,voz;
      Vitrola:disco,antiga;Gravadora:contrato,discos;Xaxado:Lampião,dança;Maracatu:Pernambuco,tambores;Carimbó:Pará,saia;Trap:batida,jovem;Soul:alma,americano;Rumba:Cuba,dança;
      Fado:Portugal,saudade;Flamenco:Espanha,castanholas;Sinfonia:orquestra,Beethoven;Bossa:Ipanema,nova;Tropicália:Caetano,Gil;Repente:viola,improviso;Cartola:Mangueira,rosas;Gonzagão:sanfona,baião;
      Dominguinhos:sanfona,Pernambuco;Belchior:Ceará,bigode;Fagner:Ceará,borbulhas;Alceu:Valença,anunciação;Jobim:Tom,Ipanema;Vinicius:poetinha,Moraes;Toquinho:aquarela,violão;Sepultura:metal,cemitério;
      Pabllo:cantora,Vittar;Nirvana:Cobain,grunge;Coldplay:Yellow,pulseiras;Bach:barroco,alemão;Chopin:polonês,piano;Vivaldi:estações,violino;Levita:tribo,músico;Hillsong:Austrália,igreja;
      Eyshila:gospel,cantora;Lauriete:gospel,capixaba;Trazendo:arca,gospel;Kemuel:gospel,grupo;Morada:gospel,casa;Oceanos:Hillsong,águas;Bruna:Karla,gospel` },
  lugares: { nome: "Lugares do mundo",
    facil: `
      Brasil:samba,futebol;Argentina:tango,Messi;Uruguai:Montevidéu,mate;Paraguai:Assunção,muamba;Chile:Santiago,comprido;Peru:Incas,Lima;Cuba:charuto,Havana;México:tequila,sombreiro;
      Canadá:folha,frio;Portugal:bacalhau,Lisboa;Espanha:touro,paella;França:Eiffel,croissant;Itália:bota,pizza;Alemanha:cerveja,Berlim;Inglaterra:rei,Londres;Suíça:relógio,chocolate;
      Rússia:vodca,Moscou;Grécia:Olimpíadas,mitologia;Egito:pirâmides,Nilo;Israel:Jerusalém,judeus;Índia:Ganges,vaca;China:muralha,dragão;Japão:sushi,samurai;Coreia:kimchi,Seul;
      Austrália:canguru,Sydney;Barcelona:Gaudí,Messi;Paris:Eiffel,luz;Londres:rainha,Tâmisa;Roma:Coliseu,Papa;Veneza:gôndola,canais;Pisa:torre,torta;Jerusalém:muro,santa;
      Dubai:luxo,xeique;Miami:praia,Flórida;Orlando:Disney,parques;Hollywood:cinema,letreiro;Havaí:colar,surfe;Alasca:frio,gelado;Bahia:acarajé,axé;Pernambuco:frevo,Recife;
      Ceará:humoristas,jangada;Amazonas:Manaus,rio;Acre:dinossauros,Branco;Goiás:pequi,sertanejo;Brasília:capital,Niemeyer;Salvador:Pelourinho,acarajé;Recife:pontes,tubarão;Olinda:bonecos,ladeiras;
      Fortaleza:Iracema,Ceará;Natal:dunas,dezembro;Belém:açaí,Círio;Manaus:indústrias,Amazonas;Curitiba:ônibus,frio;Petrolina:uvas,sertão;Juazeiro:Cícero,Ivete;Gramado:chocolate,Natal;
      Santos:porto,praia;Aparecida:basílica,romaria;Copacabana:calçadão,réveillon;Ipanema:garota,praia;Rocinha:favela,Rio;Corcovado:Cristo,morro;Maracanã:futebol,Rio;Pantanal:onça,alagado;
      Amazônia:floresta,pulmão;Caatinga:cacto,sertão;Sertão:seca,Lampião;Pelourinho:Olodum,Salvador;Noronha:golfinhos,ilha;Nilo:rio,Egito;Everest:montanha,altíssima;Saara:deserto,África;
      Antártida:pinguins,gelo;Caribe:piratas,ilhas;Coliseu:gladiador,Roma;Disneylândia:Mickey,parque;Vaticano:papa,menor;Europa:continente,França;África:continente,savana;América:continente,Colombo;
      Atlântico:oceano,Brasil;Pacífico:oceano,maior;Praia:areia,mar;Montanha:alta,escalar;Caverna:escura,morcego;Cachoeira:queda,rio;Floresta:árvores,mata;Lagoa:água,parada;
      Pântano:lama,Shrek;Savana:leão,África;Vale:montanhas,entre;Duna:areia,vento;Mangue:caranguejo,lama`,
    medio: `
      Bolívia:altitude,lhama;Colômbia:Shakira,café;Venezuela:Caracas,petróleo;Jamaica:reggae,Bolt;Panamá:canal,chapéu;Escócia:saia,gaita;Irlanda:trevo,Patrício;Holanda:tulipas,moinhos;
      Suécia:IKEA,Estocolmo;Noruega:bacalhau,fiordes;Dinamarca:Lego,vikings;Polônia:Varsóvia,papa;Ucrânia:Kiev,guerra;Turquia:Istambul,novelas;Marrocos:camelo,Casablanca;Angola:Luanda,capoeira;
      Catar:Copa,Doha;Irã:Teerã,persa;Iraque:Bagdá,guerra;Afeganistão:Talibã,Cabul;Lisboa:bonde,Tejo;Porto:vinho,navios;Madri:Real,capital;Milão:moda,Itália;
      Berlim:muro,Alemanha;Istambul:Turquia,mesquitas;Moscou:Kremlin,vermelha;Cairo:Egito,pirâmides;Pequim:China,capital;Tóquio:Japão,metrópole;Washington:capital,George;Texas:cowboy,petróleo;
      Califórnia:surfe,Hollywood;Cancún:México,praia;Havana:Cuba,charuto;Lima:Peru,fruta;Bariloche:neve,Argentina;Sergipe:menor,Aracaju;Alagoas:Maceió,Djavan;Paraíba:masculina,Campina;
      Piauí:Teresina,Capivara;Maranhão:lençóis,reggae;Pará:açaí,Belém;Paraná:Curitiba,araucária;Maceió:Pajuçara,Alagoas;Aracaju:Sergipe,caranguejo;Teresina:calor,Piauí;Goiânia:sertanejo,pequi;
      Florianópolis:ilha,ostras;Caruaru:forró,barro;Ilhéus:cacau,Gabriela;Mossoró:Lampião,sal;Blumenau:Oktoberfest,alemães;Campinas:Guarani,interior;Guarujá:praia,paulista;Barretos:rodeio,peão;
      Petrópolis:imperial,serra;Búzios:Bardot,praia;Niterói:ponte,museu;Bonito:flutuação,grutas;Cerrado:pequi,ipê;Jericoacoara:vento,duna;Himalaia:cordilheira,neve;Andes:cordilheira,condor;
      Alpes:esqui,Suíça;Chernobyl:nuclear,desastre;Ásia:continente,maior;Mediterrâneo:mar,Grécia;Oásis:deserto,palmeira`,
    dificil: `
      Haiti:terremoto,Caribe;Bélgica:chocolate,Bruxelas;Áustria:Viena,Mozart;Finlândia:sauna,Noel;Islândia:gelo,vulcões;Croácia:xadrez,Modric;Moçambique:Maputo,português;Nigéria:populoso,africano;
      Quênia:safári,corredores;Etiópia:café,africano;Arábia:petróleo,deserto;Síria:Damasco,guerra;Líbano:cedro,Beirute;Paquistão:vizinho,asiático;Vietnã:guerra,Hanói;Tailândia:Bangkok,elefantes;
      Indonésia:Bali,ilhas;Filipinas:Manila,ilhas;Mongólia:Khan,estepes;Groenlândia:gelo,ilha;Florença:Itália,Renascimento;Nápoles:pizza,Maradona;Amsterdã:bicicletas,canais;Viena:valsa,Áustria;
      Atenas:Partenon,Grécia;Xangai:China,metrópole;Hiroshima:bomba,Japão;Seul:Coreia,capital;Sydney:Austrália,ópera;Chicago:touros,vento;Toronto:Canadá,torre;Caracas:Venezuela,capital;
      Cusco:Peru,Incas;Montevidéu:Uruguai,capital;Assunção:Paraguai,capital;Rondônia:Velho,Norte;Roraima:monte,Norte;Amapá:Macapá,Norte;Tocantins:Palmas,Jalapão;Macapá:Equador,Amapá;
      Palmas:Tocantins,mãos;Cuiabá:calor,Pantanal;Itabuna:cacau,Bahia;Garanhuns:frio,Pernambuco;Gravatá:frio,Pernambuco;Sobral:Ceará,eclipse;Imperatriz:Maranhão,rainha;Marabá:Pará,castanha;
      Parintins:boi,Garantido;Santarém:Pará,Alter;Canela:Gramado,cascata;Joinville:dança,Catarina;Londrina:café,Paraná;Ubatuba:praia,chuva;Paraty:colonial,cachaça;Leblon:novela,praia;
      Tiradentes:mineira,histórica;Diamantina:Chica,chapada;Pampa:gaúcho,campo;Itaparica:ilha,Bahia;Ganges:rio,Índia;Tejo:rio,Lisboa;Tâmisa:rio,Londres;Vesúvio:vulcão,Pompeia;
      Pompeia:Vesúvio,cinzas;Atacama:deserto,Chile;Sibéria:frio,Rússia;Patagônia:pinguins,sul;Ártico:urso,polo;Galápagos:tartarugas,Darwin;Bali:Indonésia,praia;Maldivas:bangalô,ilhas;
      Louvre:pirâmide,museu;Kremlin:Moscou,governo;Partenon:Grécia,colunas;Broadway:musicais,teatro;Oceania:continente,Austrália;Baía:Guanabara,mar;Golfo:mar,Pérsico` },
  profissoes: { nome: "Profissões",
    facil: `
      Médico:hospital,jaleco;Enfermeira:injeção,hospital;Dentista:broca,sorriso;Psicólogo:terapia,divã;Farmacêutico:remédio,balcão;Veterinário:animais,clínica;Biólogo:natureza,vida;Cientista:laboratório,descoberta;
      Astronauta:espaço,Lua;Professor:escola,quadro;Diretor:escola,filme;Merendeira:escola,comida;Advogado:tribunal,defesa;Juiz:martelo,sentença;Delegado:polícia,chefe;Policial:viatura,algemas;
      Detetive:lupa,mistério;Bombeiro:incêndio,mangueira;Soldado:quartel,guerra;General:exército,estrelas;Marinheiro:navio,mar;Espião:segredo,Bond;Segurança:boate,terno;Porteiro:prédio,interfone;
      Engenheiro:obra,cálculo;Arquiteto:planta,projeto;Pedreiro:tijolo,cimento;Pintor:tinta,quadro;Eletricista:fios,choque;Encanador:cano,vazamento;Carpinteiro:madeira,telhado;Mecânico:oficina,graxa;
      Borracheiro:pneu,calendário;Frentista:gasolina,posto;Motorista:volante,ônibus;Caminhoneiro:estrada,carga;Taxista:corrida,bandeira;Motoboy:entrega,trânsito;Cobrador:ônibus,troco;Piloto:avião,corrida;
      Aeromoça:avião,uniforme;Agricultor:roça,enxada;Vaqueiro:gado,gibão;Peão:rodeio,xadrez;Jardineiro:flores,tesoura;Pescador:rede,mentira;Padeiro:madrugada,pão;Cozinheiro:panela,chapéu;
      Garçom:bandeja,gorjeta;Açougueiro:carne,faca;Feirante:barraca,gritos;Sorveteiro:carrinho,gelado;Pipoqueiro:carrinho,milho;Vendedor:loja,comissão;Camelô:rua,barraca;Caixa:mercado,dinheiro;
      Gerente:chefe,banco;Secretária:agenda,telefone;Carteiro:cartas,cachorro;Gari:vassoura,laranja;Lixeiro:caminhão,coleta;Faxineira:limpeza,balde;Diarista:limpeza,Marinete;Cozinheira:fogão,avental;
      Babá:crianças,mamadeira;Costureira:agulha,máquina;Modelo:passarela,foto;Sapateiro:sola,conserto;Cabeleireiro:tesoura,salão;Barbeiro:navalha,trânsito;Manicure:unhas,esmalte;Tatuador:agulha,tinta;
      Chaveiro:cópia,porta;Fotógrafo:câmera,casamento;Jornalista:notícia,entrevista;Repórter:rua,microfone;Escritor:livro,autor;Poeta:versos,rima;Programador:código,computador;Influenciador:seguidores,Instagram;
      Youtuber:canal,vídeos;Ator:novela,personagem;Humorista:piada,riso;Palhaço:nariz,circo;Mágico:cartola,coelho;Malabarista:bolinhas,semáforo;Bailarina:sapatilha,ponta;Dançarino:ritmo,palco;
      Músico:instrumento,notas;Goleiro:luvas,gol;Atleta:treino,medalha;Coveiro:cemitério,pá;Massagista:relaxar,costas`,
    medio: `
      Cirurgião:bisturi,operação;Pediatra:crianças,médico;Cardiologista:coração,médico;Psiquiatra:mente,médico;Parteira:nascimento,bebê;Fisioterapeuta:reabilitação,exercícios;Nutricionista:dieta,alimentação;Químico:laboratório,fórmulas;
      Matemático:números,cálculo;Astrônomo:telescópio,estrelas;Historiador:passado,livros;Arqueólogo:escavação,Indiana;Bibliotecário:livros,silêncio;Investigador:pistas,crime;Vigilante:banco,noite;Zelador:prédio,manutenção;
      Síndico:condomínio,reunião;Servente:obra,ajudante;Marceneiro:móveis,madeira;Ferreiro:bigorna,espeto;Soldador:máscara,faísca;Entregador:pacote,bicicleta;Maquinista:trem,trilhos;Agrônomo:lavoura,solo;
      Tratorista:máquina,lavoura;Florista:buquê,rosas;Lenhador:machado,árvore;Garimpeiro:ouro,bateia;Domador:leão,circo;Adestrador:cães,treinar;Confeiteiro:bolo,decorar;Chef:restaurante,cozinha;
      Pizzaiolo:massa,forno;Churrasqueiro:brasa,espeto;Doceira:brigadeiro,festa;Bancário:agência,dinheiro;Contador:impostos,histórias;Economista:mercado,finanças;Fiscal:multa,vigia;Corretor:imóveis,venda;
      Recepcionista:entrada,balcão;Estagiário:aprendiz,café;Camareira:hotel,lençóis;Mordomo:mansão,culpado;Lavadeira:roupa,rio;Passadeira:ferro,roupa;Cuidador:idosos,atenção;Alfaiate:terno,medida;
      Estilista:desfile,moda;Maquiador:pincel,batom;Artesão:manual,feira;Desenhista:lápis,papel;Radialista:rádio,voz;Locutor:rodeio,voz;Dublador:voz,filme;Designer:gráfico,criativo;
      Hacker:invasão,computador;Trapezista:circo,altura;Equilibrista:corda,circo;Maestro:orquestra,batuta;Treinador:time,apito;Toureiro:capa,Espanha;Mergulhador:cilindro,mar;Vereador:cidade,câmara;
      Vidente:futuro,bola;Tradutor:idiomas,texto;Engraxate:sapato,brilho;Flanelinha:carro,vaga;Operário:fábrica,trabalhador`,
    dificil: `
      Dermatologista:pele,médico;Oftalmologista:olhos,médico;Ortopedista:ossos,gesso;Neurologista:cérebro,médico;Ginecologista:mulher,médico;Anestesista:dormir,cirurgia;Obstetra:parto,bebê;Radiologista:chapa,exame;
      Fonoaudiólogo:fala,voz;Socorrista:ambulância,emergência;Físico:leis,Einstein;Geógrafo:mapas,território;Geólogo:rochas,solo;Meteorologista:chuva,previsão;Pedagogo:ensino,crianças;Promotor:acusação,tribunal;
      Escrivão:delegacia,registro;Tabelião:cartório,assinatura;Perito:laudo,crime;Carcereiro:prisão,chaves;Sargento:quartel,Garcia;Serralheiro:portão,ferro;Vidraceiro:janela,cortar;Gesseiro:teto,branco;
      Azulejista:cerâmica,parede;Topógrafo:terreno,medição;Funileiro:lataria,carro;Comissário:bordo,avião;Boiadeiro:gado,berrante;Apicultor:abelhas,mel;Minerador:mina,capacete;Barman:drinques,balcão;
      Barista:café,espuma;Quitandeiro:verduras,frutas;Baleiro:trem,doces;Balconista:loja,atendimento;Lojista:loja,dono;Repositor:prateleira,mercado;Auditor:contas,fiscalizar;Leiloeiro:martelo,lance;
      Telefonista:ligações,alô;Governanta:mansão,casa;Bordadeira:linha,bastidor;Joalheiro:anel,brilhante;Ourives:ouro,joia;Relojoeiro:ponteiros,conserto;Oleiro:barro,vaso;Escultor:estátua,pedra;
      Cinegrafista:filmar,câmera;Cineasta:filme,direção;Editor:livro,vídeo;Publicitário:propaganda,criativo;Ventríloquo:boneco,voz;Coreógrafo:passos,dança;Jóquei:cavalo,corrida;Diplomata:embaixada,Itamaraty;
      Taxidermista:empalhar,animais;Benzedeira:arruda,reza;Despachante:Detran,documentos;Estivador:porto,carga;Sommelier:vinho,taça;Dedetizador:baratas,veneno;Ferramenteiro:molde,indústria;Torneiro:Lula,metal;
      Metalúrgico:fábrica,sindicato` },
  objetos: { nome: "Objetos",
    facil: `
      Geladeira:fria,cozinha;Fogão:panela,bocas;Forno:assar,quente;Liquidificador:suco,hélice;Torradeira:pão,saltar;Panela:fogão,tampa;Frigideira:ovo,rasa;Garfo:dentes,espetar;
      Colher:sopa,concha;Faca:corte,lâmina;Prato:comida,redondo;Copo:beber,vidro;Xícara:café,pires;Caneca:chope,alça;Jarra:suco,alça;Garrafa:gargalo,vidro;
      Bandeja:garçom,servir;Ralador:queijo,coco;Peneira:farinha,furinhos;Abridor:lata,garrafa;Canudo:suco,chupar;Palito:dente,sorvete;Guardanapo:boca,papel;Avental:cozinha,amarrar;
      Marmita:almoço,trabalho;Lixeira:lixo,tampa;Vassoura:bruxa,varrer;Rodo:água,puxar;Balde:água,alça;Pá:cavar,lixo;Esponja:louça,Bob;Detergente:louça,espuma;
      Sabão:roupa,espuma;Varal:roupa,sol;Cabide:armário,camisa;Tanque:lavar,guerra;Torneira:água,pingar;Chuveiro:banho,quente;Banheira:espuma,banho;Pia:louça,torneira;
      Privada:descarga,banheiro;Espelho:reflexo,vaidade;Sabonete:banho,cheiroso;Xampu:cabelo,espuma;Desodorante:axila,cheiro;Perfume:cheiro,frasco;Toalha:banho,secar;Escova:dentes,cabelo;
      Pente:cabelo,dentes;Secador:cabelo,vento;Esmalte:unha,cor;Batom:lábios,vermelho;Cama:dormir,quarto;Colchão:molas,dormir;Travesseiro:cabeça,dormir;Lençol:cama,fantasma;
      Cobertor:frio,cama;Berço:bebê,grades;Rede:balançar,nordeste;Armário:roupas,portas;Gaveta:puxar,meias;Sofá:sala,televisão;Cadeira:sentar,pernas;Banco:praça,sentar;
      Mesa:quatro,jantar;Tapete:chão,Aladdin;Cortina:janela,pano;Almofada:sofá,fofa;Quadro:parede,pintura;Vaso:flores,barro;Vela:apagão,aniversário;Lâmpada:luz,ideia;
      Lanterna:escuro,pilha;Pilha:energia,controle;Tomada:parede,plugue;Ventilador:vento,hélices;Televisão:novela,tela;Celular:ligar,tela;Carregador:bateria,fio;Computador:teclado,digital;
      Mouse:clique,rato;Impressora:papel,tinta;Calculadora:contas,números;Relógio:horas,ponteiros;Despertador:manhã,barulho;Balança:peso,justiça;Campainha:porta,visita;Porta:entrada,maçaneta;
      Chave:abrir,porta;Cadeado:trancar,portão;Janela:vidro,vento;Escada:degraus,subir;Cofre:dinheiro,senha;Martelo:prego,bater;Prego:martelo,parede;Parafuso:rosca,girar;
      Machado:lenha,cortar;Mangueira:jardim,água;Cola:grudar,escola;Corda:nó,pular;Tesoura:cortar,cabelo;Agulha:linha,furar;Botão:camisa,apertar;Zíper:calça,fechar;
      Caneta:escrever,tinta;Lápis:grafite,escrever;Borracha:apagar,escola;Apontador:lápis,lâmina;Caderno:folhas,escola;Livro:páginas,ler;Régua:medir,trinta;Mochila:costas,escola;
      Envelope:carta,fechar;Jornal:notícias,papel;Revista:capa,fotos;Óculos:enxergar,lentes;Carteira:dinheiro,bolso;Bolsa:mulher,alça;Mala:viagem,rodinhas;Anel:dedo,joia;
      Colar:pescoço,joia;Brinco:orelha,par;Pulseira:braço,enfeite;Boné:cabeça,aba;Chapéu:cabeça,cowboy;Cinto:calça,fivela;Gravata:terno,pescoço;Luva:mão,frio;
      Meia:pé,par;Sapato:pé,cadarço;Chinelo:dedo,Havaianas;Bota:cano,chuva;Peruca:cabelo,falso;Bengala:apoio,idoso;Pneu:borracha,furar;Volante:dirigir,girar;
      Buzina:barulho,trânsito;Capacete:moto,cabeça;Dado:sorte,seis;Baralho:cartas,truco;Dominó:pedras,pontinhos;Pião:girar,corda;Pipa:vento,linha;Boneca:menina,brincar;
      Bambolê:cintura,girar;Balão:festa,estourar;Apito:soprar,juiz;Chupeta:bebê,boca;Mamadeira:bebê,leite;Fralda:bebê,trocar;Barraca:acampar,lona;Boia:flutuar,braço;
      Fósforo:caixinha,riscar;Gaiola:pássaro,grades;Aquário:peixe,vidro;Coleira:cachorro,pescoço`,
    medio: `
      Batedeira:bolo,massa;Cafeteira:pó,acordar;Coador:café,pano;Sanduicheira:misto,quente;Chaleira:água,apito;Bule:café,bico;Pires:xícara,apoio;Taça:vinho,brinde;
      Tigela:sopa,funda;Funil:gargalo,cone;Pilão:socar,alho;Assadeira:forno,frango;Saleiro:mesa,tempero;Desinfetante:banheiro,cheiro;Aspirador:pó,barulho;Pregador:roupa,varal;
      Cesto:roupa,basquete;Bacia:água,lavar;Descarga:vaso,água;Ralo:água,buraco;Condicionador:cabelo,macio;Chapinha:cabelo,alisar;Grampo:cabelo,prender;Barbeador:barba,lâmina;
      Pinça:sobrancelha,tirar;Lixa:unha,áspera;Edredom:frio,fofo;Fronha:travesseiro,capa;Beliche:dois,escadinha;Cômoda:gavetas,quarto;Estante:livros,sala;Prateleira:parede,mercado;
      Poltrona:confortável,vovô;Persiana:janela,lâminas;Abajur:cabeceira,luz;Interruptor:luz,parede;Tablet:tela,toque;Notebook:portátil,tela;Teclado:letras,digitar;Cronômetro:tempo,corrida;
      Termômetro:febre,temperatura;Interfone:prédio,portaria;Maçaneta:porta,girar;Fechadura:chave,porta;Chaveiro:argola,penduricalho;Corrente:elos,bicicleta;Portão:garagem,entrada;Alicate:apertar,cortar;
      Serrote:madeira,cortar;Furadeira:buraco,barulho;Enxada:roça,capinar;Regador:plantas,água;Pincel:tinta,artista;Agenda:compromissos,datas;Estojo:lápis,guardar;Lousa:giz,professor;
      Grampeador:papéis,prender;Lupa:aumentar,detetive;Binóculo:longe,olhos;Aliança:casamento,dedo;Cachecol:pescoço,frio;Cadarço:amarrar,tênis;Sandália:pé,verão;Muleta:apoio,perna;
      Seringa:injeção,agulha;Extintor:fogo,vermelho;Retrovisor:espelho,atrás;Isopor:gelo,branco;Pote:tampa,guardar;Isqueiro:fogo,acender;Âncora:navio,fundo;Flecha:arco,alvo`,
    dificil: `
      Caçarola:cozinhar,alça;Travessa:servir,rua;Concha:feijão,mar;Escumadeira:furos,fritura;Espátula:bolo,virar;Lancheira:escola,merenda;Esfregão:chão,molhado;Espanador:pó,penas;
      Presilha:cabelo,prender;Navalha:barbeiro,afiada;Rímel:cílios,maquiagem;Mosquiteiro:véu,cama;Banqueta:balcão,alta;Castiçal:suporte,velas;Lustre:teto,cristal;Lampião:querosene,cangaço;
      Extensão:fio,tomada;Aquecedor:frio,calor;Ampulheta:areia,tempo;Capacho:porta,pés;Cofrinho:porquinho,moedas;Trena:medir,metro;Foice:cortar,morte;Facão:mato,cortar;
      Ancinho:folhas,jardim;Durex:fita,transparente;Barbante:amarrar,fio;Alfinete:furar,costura;Dedal:costura,dedo;Velcro:gruda,tênis;Transferidor:ângulos,escola;Compasso:círculo,ponta;
      Giz:lousa,branco;Clipe:papel,prender;Carimbo:tinta,bater;Selo:carta,colar;Pasta:documentos,dente;Prancheta:técnico,apoiar;Sacola:compras,mercado;Broche:roupa,enfeite;
      Tamanco:madeira,barulho;Leque:abanar,Espanha;Curativo:machucado,colar;Estetoscópio:coração,médico;Chocalho:bebê,barulho;Moringa:barro,água;Cinzeiro:cigarro,cinzas;Cachimbo:fumaça,Saci;
      Berrante:boi,soprar;Sela:cavalo,montar;Ferradura:sorte,cavalo;Ratoeira:queijo,armadilha;Espantalho:corvos,palha;Remo:barco,braços;Arco:flecha,Robin;Escudo:proteção,guerreiro;
      Algema:prisão,pulso` },
  esportes: { nome: "Outros esportes",
    facil: `
      Vôlei:rede,saque;Basquete:cesta,Jordan;Tênis:raquete,Guga;Golfe:taco,buraco;Peteca:penas,palma;Queimada:bola,escola;Natação:piscina,touca;Mergulho:mar,cilindro;
      Surfe:onda,Medina;Vela:vento,barco;Remo:barco,braços;Esqui:neve,montanha;Maratona:quilômetros,corrida;Salto:distância,sapato;Ginástica:Daiane,acrobacia;Trampolim:pular,piscina;
      Judô:quimono,Japão;Caratê:Miyagi,quimono;Capoeira:berimbau,Bahia;Boxe:luvas,Tyson;Sumô:gordos,Japão;Esgrima:espada,máscara;Hipismo:cavalo,obstáculos;Rodeio:touro,Barretos;
      Vaquejada:boi,nordeste;Skate:rodinhas,manobra;Patins:rodinhas,pés;Patinete:empurrar,rodinhas;Kart:pequeno,corrida;Automobilismo:carros,Senna;Escalada:montanha,corda;Trilha:mato,caminhada;
      Paraquedismo:avião,queda;Caminhada:andar,passos;Corrida:tênis,velocidade;Musculação:pesos,academia;Zumba:dança,academia;Alongamento:esticar,antes;Abdominal:barriga,exercício;Flexão:braços,chão;
      Esteira:correr,academia;Barra:pendurar,academia;Ringue:cordas,luta;Nocaute:apagar,luta;Golpe:luta,acertar;Quimono:faixa,Japão;Faixa:preta,cintura;Cinturão:campeão,luta;
      Xadrez:tabuleiro,rainha;Damas:tabuleiro,peças;Dominó:pedras,praça;Sinuca:taco,caçapa;Boliche:pinos,bola;Truco:cartas,seis;Buraco:cartas,rua;Videogame:console,controle;
      Amarelinha:pular,céu;Saque:vôlei,banco;Bloqueio:rede,mãos;Cesta:basquete,Páscoa;Drible:quicar,passar;Raquete:tênis,cordas;Taco:golfe,assoalho;Quadra:ginásio,linhas;
      Ginásio:coberto,quadra;Piscina:água,cloro;Pista:corrida,dança;Pódio:três,medalha;Medalha:ouro,pescoço;Troféu:campeão,taça;Recorde:superar,marca;Olimpíadas:anéis,quatro;
      Tocha:olímpica,fogo;Cronômetro:tempo,parar;Largada:início,corrida;Chegada:linha,final;Capacete:proteção,cabeça;Touca:natação,cabeça;Maiô:natação,mulher;Sunga:praia,homem;
      Prancha:surfe,parafina;Paraquedas:salto,abrir;Academia:treino,espelho;Treinador:instrui,apito;Atleta:esporte,treino;Nadador:Cielo,piscina;Corredor:pista,casa;Lutador:ringue,golpes;
      Surfista:onda,prancha;Jogador:time,contrato;Campeão:primeiro,troféu;Senna:capacete,Fórmula;Guga:saibro,catarinense;Bolt:raio,Jamaica;Pelé:rei,futebol;Tyson:orelha,boxe;
      Rayssa:fadinha,skate`,
    medio: `
      Handebol:mãos,gol;Beisebol:taco,luva;Futevôlei:praia,pés;Frescobol:praia,raquete;Canoagem:rio,remo;Rafting:bote,corredeira;Patinação:gelo,rodinhas;Atletismo:corrida,pista;
      Revezamento:bastão,equipe;Barreiras:pular,corrida;Arremesso:lançar,cesta;Dardo:alvo,lançar;Martelo:lançar,girar;MMA:octógono,Anderson;Tourada:Espanha,capa;Ciclismo:pedal,capacete;
      Motocross:saltos,lama;Rali:Dakar,carro;Alpinismo:montanha,neve;Rapel:corda,descer;Tirolesa:cabo,deslizar;Parapente:voar,montanha;Crossfit:intenso,box;Pilates:postura,bola;
      Agachamento:pernas,descer;Supino:peito,barra;Polichinelo:pular,braços;Halter:peso,braço;Tatame:judô,chão;Round:luta,assalto;Bilhar:taco,mesa;Pebolim:bonecos,mesa;
      Pôquer:cartas,blefe;Cortada:vôlei,forte;Manchete:vôlei,jornal;Enterrada:cesta,aro;Doping:proibido,exame;Bandeirada:quadriculada,vitória;Ultrapassagem:passar,frente;Joelheira:proteção,perna;
      Cotoveleira:proteção,braço;Ginasta:flexível,Rebeca;Skatista:Rayssa,manobra;Tenista:Guga,quadra;Piquet:Fórmula,tricampeão;Barrichello:Ferrari,segundo;Massa:Ferrari,Felipe;Hamilton:Mercedes,inglês;
      Schumacher:Ferrari,alemão;Phelps:piscina,medalhas;Jordan:Bulls,tênis;Kobe:Lakers,basquete;Oscar:cestinha,basquete;Popó:baiano,boxe;Medina:surfista,Maresias;Rebeca:ginasta,ouro;
      Daiane:ginasta,brasileirinho`,
    dificil: `
      Badminton:peteca,raquete;Squash:parede,raquete;Rúgbi:oval,tackle;Críquete:taco,Índia;Hóquei:taco,gelo;Bodyboard:prancha,deitado;Windsurf:prancha,vela;Kitesurf:pipa,prancha;
      Caiaque:remo,rio;Snowboard:prancha,neve;Trenó:neve,cachorros;Curling:vassoura,gelo;Triatlo:três,Ironman;Decatlo:dez,provas;Pentatlo:cinco,provas;Bastão:revezamento,passar;
      Argolas:Zanetti,pendurado;Taekwondo:chutes,Coreia;Kickboxing:chutes,luvas;Turfe:cavalos,apostas;Polo:cavalo,camisa;Parkour:pular,cidade;Balonismo:cesto,voar;Slackline:fita,equilíbrio;
      Halterofilismo:peso,levantar;Spinning:bicicleta,academia;Hidroginástica:piscina,idosos;Octógono:luta,oito;Ippon:judô,perfeito;Gamão:tabuleiro,dados;Bocha:bola,italianos;Levantador:vôlei,Bruninho;
      Oposto:vôlei,contrário;Garrafão:basquete,água;Pivô:basquete,alto;Armador:basquete,criador;Backhand:tênis,golpe;Raia:piscina,peixe;Paralimpíadas:deficientes,superação;Delegação:atletas,país;
      Boxes:pneus,parada;Snorkel:respirar,mergulho;Verstappen:holandês,tetracampeão;Federer:suíço,tênis;Nadal:saibro,espanhol;Djokovic:sérvio,tênis;Sharapova:russa,tênis;Cielo:nadador,cinquenta;
      LeBron:Lakers,rei;Hortência:rainha,basquete;Paula:Magic,basquete;Bernardinho:nervoso,vôlei;Giba:vôlei,ponteiro;Ali:borboleta,boxe;Minotauro:MMA,baiano;Italo:surfista,potiguar;
      Biles:ginasta,americana;Zanetti:argolas,ouro;Scheidt:vela,Robert;Rafaela:judô,ouro` },
};
const NIVEIS = { facil: 'Fácil', medio: 'Médio', dificil: 'Difícil' };
for (const t of Object.values(TEMAS)) {
  t.dicas = {}; t.nivel = {};
  for (const n in NIVEIS) for (const item of t[n].split(';')) {
    const [p, d] = item.trim().split(':');
    t.dicas[p] = d.split(','); t.nivel[p] = n;
  }
  t.palavras = Object.keys(t.dicas);
}
