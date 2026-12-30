/* StayOnPaper – Urlaubsregionen in Deutschland: Jede bekommt ein eigenes Bild aus Landschaft, Bauweise und Typischem.
   Alle Zeichnungen sind eigene Entwürfe. Sie geben kein Logo, keinen Schriftzug und keine Werbegrafik eines Tourismusverbands wieder. */
(function (W) {
  'use strict';
  // Kennung|Name|Land|Breite|Länge|Reichweite km|Gelände|Wasser|Bewuchs|Bauweise|Typisches|Farben
  const L = `nordfriesland|Nordfriesland|SH|54.62|8.92|28|flach|meer|wiese|reet|schafe|meer
nordfriesinseln|Nordfriesische Inseln und Halligen|SH|54.7|8.4|26|duene|meer|gras|reet|korb|meer
dithmarschen|Dithmarschen|SH|54.13|9.02|24|flach|meer|feld|muehle|schafe|meer
helgoland|Helgoland|SH|54.18|7.89|12|klippe|meer|gras|turm|robbe|ostsee
flensburg|Flensburger Förde|SH|54.79|9.5|20|huegel|meer|laub|back|segel|ostsee
schlei|Schlei und Angeln|SH|54.6|9.75|18|huegel|see|feld|reet|segel|feld
kielerbucht|Kieler Bucht|SH|54.38|10.2|22|flach|meer|laub|turm|segel|ostsee
fehmarn|Fehmarn|SH|54.45|11.12|14|flach|meer|raps|muehle|drachen|feld
luebeckerbucht|Lübecker Bucht|SH|54.0|10.85|24|duene|meer|gras|back|korb|ostsee
holsteinschweiz|Holsteinische Schweiz|SH|54.16|10.45|16|huegel|see|laub|schloss|kanu|see
lauenburg|Herzogtum Lauenburg|SH|53.62|10.72|20|huegel|see|laub|fach|kranich|see
mittelholstein|Mittelholstein|SH|54.08|9.8|28|flach|fluss|wiese|bauern|rad|feld
hamburg|Hamburg|HH|53.55|9.99|18|flach|meer|-|speicher|kutter|stadt
bremen|Bremen|HB|53.08|8.81|14|flach|fluss|laub|giebel|segel|stadt
bremerhaven|Bremerhaven|HB|53.55|8.58|10|flach|meer|-|turm|kutter|meer
ostfriesinseln|Ostfriesische Inseln|NI|53.72|7.3|34|duene|meer|gras|turm|moewe|meer
ostfriesland|Ostfriesland|NI|53.42|7.4|30|flach|kanal|wiese|muehle|kuh|feld
butjadingen|Butjadingen und Jadebusen|NI|53.52|8.25|18|flach|meer|wiese|reet|kutter|meer
cuxland|Cuxhavener Küste|NI|53.8|8.72|20|duene|meer|gras|turm|kutter|ostsee
altesland|Altes Land|NI|53.52|9.65|15|flach|fluss|obst|fach|apfel|wein
teufelsmoor|Teufelsmoor|NI|53.25|8.98|15|flach|kanal|birke|reet|kahn|heide
ammerland|Ammerland|NI|53.2|8.0|16|flach|see|laub|muehle|rad|see
oldenburgerland|Oldenburger Land|NI|53.05|8.4|20|flach|fluss|laub|fach|pferd|feld
muensterlandnord|Oldenburger Münsterland|NI|52.78|8.1|22|flach|see|feld|fach|pferd|feld
emsland|Emsland|NI|52.75|7.35|28|flach|fluss|birke|schloss|rad|feld
bentheim|Grafschaft Bentheim|NI|52.42|7.0|16|huegel|kanal|laub|burg|rad|feld
osnabrueck|Osnabrücker Land|NI|52.32|8.05|22|huegel|kanal|laub|fach|rad|wald
steinhude|Steinhuder Meer|NI|52.47|9.32|14|flach|see|schilf|reet|segel|see
mittelweser|Mittelweser|NI|52.68|9.1|20|flach|fluss|wiese|bauern|storch|see
weserbergland|Weserbergland|NI|51.95|9.42|28|huegel|fluss|laub|fach|kanu|wald
hannover|Hannover|NI|52.37|9.73|16|flach|see|laub|schloss|segel|stadt
hildesheim|Hildesheimer Land|NI|52.12|9.98|16|huegel|-|feld|fach|rad|feld
braunschweig|Braunschweiger Land|NI|52.26|10.6|24|flach|fluss|laub|fach|rad|stadt
lueneburgerheide|Lüneburger Heide|NI|53.05|9.95|34|huegel|-|heide|reet|schafe|heide
wendland|Wendland|NI|53.0|11.1|18|flach|fluss|birke|fach|storch|wald
solling|Solling und Göttinger Land|NI|51.62|9.75|20|hoch|-|laub|fach|hirsch|wald
harz|Harz|NI, ST, TH|51.75|10.75|32|hoch|see|tanne|fach|lok|wald
altmark|Altmark|ST|52.7|11.55|30|flach|fluss|feld|back|storch|feld
magdeburg|Magdeburg und Börde|ST|52.12|11.6|24|flach|fluss|feld|dom|rad|feld
anhalt|Anhalt und Wittenberg|ST|51.84|12.35|28|flach|fluss|laub|schloss|biber|see
halle|Halle und Mansfelder Land|ST|51.5|11.85|20|huegel|see|feld|dom|rad|stein
saaleunstrut|Saale-Unstrut|ST|51.16|11.75|18|huegel|fluss|reben|burg|trauben|wein
muensterland|Münsterland|NW|51.95|7.6|34|flach|see|laub|wasser|pferd|see
teutoburgerwald|Teutoburger Wald|NW|51.95|8.75|30|huegel|-|laub|fach|rad|wald
sauerland|Sauerland|NW|51.25|8.25|36|hoch|see|tanne|schiefer|hirsch|wald
siegerland|Siegerland-Wittgenstein|NW|50.95|8.2|20|hoch|-|laub|fach|eule|herbst
bergischesland|Bergisches Land|NW|51.08|7.35|22|huegel|see|laub|schiefer|kuh|wald
ruhrgebiet|Ruhrgebiet|NW|51.48|7.15|26|huegel|kanal|laub|foerder|rad|stadt
niederrhein|Niederrhein|NW|51.6|6.35|32|flach|fluss|weide|muehle|kuh|feld
duesseldorf|Düsseldorf|NW|51.23|6.78|12|flach|fluss|laub|giebel|kutter|stadt
koeln|Köln|NW|50.94|6.96|14|flach|fluss|laub|dom|kutter|stadt
siebengebirge|Bonn und Siebengebirge|NW|50.7|7.18|14|kegel|fluss|laub|ruine|kutter|wein
aachen|Aachen|NW|50.78|6.1|12|huegel|-|laub|giebel|pferd|stadt
eifel|Eifel|NW, RP|50.4|6.55|34|hoch|see|misch|fach|specht|wald
vulkaneifel|Vulkaneifel|RP|50.2|6.88|20|kegel|maar|laub|kirche|kuh|see
ahrtal|Ahrtal|RP|50.53|7.05|11|hoch|fluss|reben|winzer|trauben|wein
mosel|Mosel|RP|50.0|7.05|28|hoch|fluss|reben|burg|trauben|wein
hunsrueck|Hunsrück|RP|49.93|7.35|24|hoch|-|misch|schiefer|specht|wald
naheland|Naheland|RP|49.8|7.65|16|huegel|fluss|reben|ruine|trauben|stein
mittelrhein|Mittelrheintal|RP|50.17|7.68|18|hoch|fluss|reben|burg|kutter|wein
rheinhessen|Rheinhessen|RP|49.8|8.15|22|huegel|-|reben|kirche|trauben|feld
weinstrasse|Deutsche Weinstraße|RP|49.35|8.12|20|huegel|-|reben|winzer|mandel|wein
pfaelzerwald|Pfälzerwald|RP|49.25|7.8|20|fels|-|misch|ruine|hirsch|herbst
pfaelzerbergland|Pfälzer Bergland|RP|49.6|7.55|16|huegel|-|wiese|ruine|schafe|wald
westerwald|Westerwald|RP, HE, NW|50.62|7.85|28|hoch|see|misch|fach|krug|wald
saarschleife|Saarschleife und Saargau|SL|49.5|6.58|16|hoch|fluss|laub|kirche|kanu|wald
stwendel|Sankt Wendeler Land|SL|49.5|7.1|15|huegel|see|laub|kirche|segel|see
bliesgau|Bliesgau|SL|49.18|7.2|14|huegel|-|obst|kirche|schafe|feld
saarbruecken|Saarbrücken und Umgebung|SL|49.25|6.95|14|huegel|fluss|laub|schloss|kanu|stadt
nordhessen|Nordhessen|HE|51.2|9.5|30|hoch|see|laub|fach|fuchs|wald
waldeck|Waldecker Land|HE|51.2|8.95|18|hoch|see|laub|schloss|segel|see
werratal|Werratal|HE|51.2|10.0|14|huegel|fluss|obst|fach|kanu|obst
lahntal|Lahntal|HE, RP|50.55|8.5|24|huegel|fluss|laub|burg|kanu|see
vogelsberg|Vogelsberg|HE|50.52|9.2|18|hoch|-|misch|fach|kuh|wald
wetterau|Wetterau|HE|50.35|8.85|15|huegel|-|obst|fach|storch|feld
taunus|Taunus|HE|50.22|8.45|20|hoch|-|misch|burg|specht|wald
rheingau|Rheingau|HE|50.02|8.0|12|huegel|fluss|reben|schloss|trauben|wein
frankfurt|Frankfurt und Rhein-Main|HE|50.1|8.68|16|flach|fluss|laub|hochhaus|kutter|stadt
bergstrasse|Bergstraße|HE, BW|49.68|8.63|12|huegel|-|reben|burg|mandel|wein
odenwald|Odenwald|HE, BW, BY|49.6|8.95|20|hoch|-|laub|fach|eule|wald
spessart|Spessart|BY, HE|50.02|9.4|20|hoch|-|laub|fach|hirsch|herbst
rhoen|Rhön|HE, BY, TH|50.5|9.95|22|kegel|-|wiese|fach|schafe|feld
nordschwarzwald|Nordschwarzwald|BW|48.62|8.4|20|hoch|see|tanne|hof|uhr|wald
mittelschwarzwald|Mittlerer Schwarzwald|BW|48.25|8.2|18|hoch|-|tanne|hof|uhr|wald
suedschwarzwald|Südschwarzwald|BW|47.85|8.05|22|hoch|see|tanne|hof|kuh|wald
kaiserstuhl|Kaiserstuhl|BW|48.1|7.67|9|terrasse|-|reben|winzer|trauben|wein
markgraefler|Markgräflerland|BW|47.8|7.65|13|huegel|-|reben|kirche|storch|feld
ortenau|Ortenau|BW|48.47|7.95|14|huegel|-|reben|fach|kirsche|wein
kraichgau|Kraichgau|BW|49.12|8.75|15|huegel|-|feld|fach|pferd|feld
kurpfalz|Heidelberg und Kurpfalz|BW|49.42|8.65|12|huegel|fluss|laub|ruine|kanu|herbst
taubertal|Taubertal|BW, BY|49.55|9.72|18|huegel|fluss|reben|stadttor|rad|wein
hohenlohe|Hohenlohe|BW|49.22|9.75|18|huegel|fluss|obst|schloss|kuh|feld
heilbronn|Heilbronner Land|BW|49.15|9.2|14|huegel|fluss|reben|stadttor|trauben|feld
stuttgart|Stuttgart und Umgebung|BW|48.78|9.18|18|huegel|fluss|reben|giebel|trauben|stadt
schwaebischerwald|Schwäbischer Wald|BW|48.98|9.65|14|hoch|-|misch|wassermuehle|specht|wald
schwaebischealb|Schwäbische Alb|BW|48.42|9.45|34|tafel|-|heide2|burg|schafe|stein
oberschwaben|Oberschwaben|BW|48.0|9.7|24|huegel|see|feld|zwiebel|storch|feld
bodensee|Bodensee|BW, BY|47.67|9.4|24|alpen|see|obst|zwiebel|segel|see
hegau|Hegau|BW|47.8|8.8|12|kegel|-|feld|ruine|kuh|feld
allgaeu|Allgäu|BY, BW|47.62|10.3|28|alpen|see|wiese|zwiebel|kuh|alpen
bayschwaben|Bayerisch-Schwaben|BY|48.45|10.65|30|flach|fluss|laub|zwiebel|storch|feld
zugspitze|Zugspitzregion|BY|47.5|11.1|16|alpen|see|tanne|alm|steinbock|alpen
pfaffenwinkel|Pfaffenwinkel|BY|47.8|10.98|16|alpen|-|wiese|zwiebel|kuh|feld
fuenfseen|Fünfseenland|BY|48.0|11.2|14|alpen|see|laub|villa|segel|see
toelzerland|Tölzer Land|BY|47.72|11.5|14|alpen|fluss|tanne|bauern|pferd|alpen
tegernsee|Tegernsee und Schliersee|BY|47.72|11.8|11|alpen|see|wiese|bauern|segel|alpen
chiemsee|Chiemsee und Chiemgau|BY|47.85|12.45|20|alpen|see|wiese|zwiebel|segel|see
berchtesgaden|Berchtesgadener Land|BY|47.65|12.98|15|alpen|see|tanne|zwiebel|steinbock|see
innsalzach|Inn-Salzach|BY|48.22|12.65|18|huegel|fluss|laub|burg|kanu|stein
muenchen|München|BY|48.14|11.57|15|alpen|fluss|laub|zwiebel|rad|stadt
dachauerland|Dachauer Land|BY|48.3|11.42|13|huegel|-|birke|schloss|kuh|feld
hallertau|Hallertau|BY|48.6|11.75|18|huegel|-|hopfen|zwiebel|storch|feld
altmuehltal|Altmühltal|BY|48.93|11.35|22|tafel|fluss|heide2|burg|kanu|stein
fraenkseen|Fränkisches Seenland|BY|49.13|10.85|14|huegel|see|laub|fach|segel|see
mittelfranken|Westliches Mittelfranken|BY|49.3|10.45|20|huegel|-|feld|stadttor|rad|herbst
nuernberg|Nürnberg|BY|49.45|11.08|12|flach|fluss|laub|burg|rad|stadt
fraenkschweiz|Fränkische Schweiz|BY|49.8|11.3|15|fels|fluss|laub|burg|kirsche|stein
frankenalb|Nürnberger Land und Frankenalb|BY|49.5|11.45|14|tafel|fluss|laub|fach|specht|stein
steigerwald|Steigerwald|BY|49.85|10.5|15|huegel|-|laub|fach|eule|herbst
hassberge|Haßberge|BY|50.1|10.6|13|huegel|-|laub|ruine|specht|herbst
weinfranken|Fränkisches Weinland|BY|49.85|10.05|20|huegel|fluss|reben|dom|trauben|wein
coburg|Coburger Land|BY|50.26|10.97|12|huegel|-|laub|burg|rad|feld
obermain|Bamberg und Obermain|BY|50.0|11.0|14|huegel|fluss|laub|giebel|kahn|stadt
frankenwald|Frankenwald|BY|50.32|11.55|14|hoch|fluss|tanne|schiefer|floss|wald
fichtelgebirge|Fichtelgebirge|BY|50.05|11.85|16|fels|see|tanne|kirche|luchs|wald
oberpfaelzerwald|Oberpfälzer Wald|BY|49.5|12.35|22|hoch|see|tanne|ruine|hirsch|wald
bayerjura|Regensburg und Bayerischer Jura|BY|49.1|11.95|20|tafel|fluss|laub|dom|kahn|stein
bayerischerwald|Bayerischer Wald|BY|48.98|13.15|30|hoch|see|tanne|bauern|luchs|wald
passau|Passauer Land|BY|48.57|13.4|15|huegel|fluss|laub|zwiebel|kutter|stadt
rottal|Rottal-Inn|BY|48.4|12.95|14|huegel|fluss|feld|bauern|pferd|feld
berlin|Berlin|BE|52.52|13.4|18|flach|fluss|laub|berlin|kutter|stadt
potsdam|Potsdam|BB|52.4|13.05|9|huegel|see|laub|schloss|segel|see
havelland|Havelland|BB|52.55|12.55|24|flach|fluss|obst|back|kranich|feld
prignitz|Prignitz|BB|53.1|12.05|22|flach|fluss|feld|fach|storch|feld
ruppin|Ruppiner Seenland|BB|52.98|12.95|22|flach|see|birke|schloss|kanu|see
uckermark|Uckermark|BB|53.2|13.8|26|huegel|see|raps|feldstein|kranich|feld
barnim|Barnimer Land|BB|52.83|13.65|18|flach|see|birke|feldstein|biber|see
oderland|Märkische Schweiz und Oderbruch|BB|52.6|14.2|22|huegel|fluss|weide|feldstein|storch|feld
oderspree|Oder-Spree-Seen|BB|52.25|14.1|20|flach|see|birke|villa|segel|see
dahmeseen|Dahme-Seen|BB|52.2|13.68|14|flach|see|birke|villa|kanu|see
spreewald|Spreewald|BB|51.87|13.95|18|flach|kanal|weide|blockhaus|kahn|wald
lausitz|Niederlausitz und Lausitzer Seen|BB, SN|51.6|14.15|24|flach|see|birke|foerder|rad|see
flaeming|Fläming|BB, ST|52.02|12.9|24|huegel|-|birke|burg|rad|feld
elbeelster|Elbe-Elster-Land|BB|51.6|13.4|18|flach|fluss|obst|wassermuehle|storch|feld
ruegen|Rügen|MV|54.42|13.45|24|kreide|meer|-|villa|segel|ostsee
hiddensee|Hiddensee|MV|54.55|13.1|8|duene|meer|gras|turm|moewe|ostsee
darss|Fischland, Darß und Zingst|MV|54.4|12.55|18|duene|meer|gras|reet|kranich|ostsee
usedom|Usedom|MV|53.95|14.05|18|duene|meer|gras|villa|korb|ostsee
vorpommern|Vorpommern|MV|54.05|13.2|26|flach|meer|feld|back|kranich|ostsee
mecklostsee|Mecklenburgische Ostseeküste|MV|54.12|11.85|28|duene|meer|gras|turm|segel|ostsee
seenplatte|Mecklenburgische Seenplatte|MV|53.42|12.75|32|flach|see|schilf|bootshaus|kanu|see
mecklschweiz|Mecklenburgische Schweiz|MV|53.75|12.65|18|huegel|see|feld|schloss|kranich|feld
schwerin|Schwerin und Westmecklenburg|MV|53.6|11.4|26|flach|see|laub|schloss|segel|see
dresden|Dresden|SN|51.05|13.74|13|huegel|fluss|reben|dom|kutter|stadt
elbland|Sächsisches Elbland|SN|51.18|13.45|14|huegel|fluss|reben|dom|kutter|wein
saechsschweiz|Sächsische Schweiz|SN|50.93|14.12|14|fels|fluss|misch|umgebinde|kutter|herbst
erzgebirge|Erzgebirge|SN|50.62|13.1|32|hoch|see|tanne|foerder|schwib|wald
oberlausitz|Oberlausitz|SN|51.2|14.55|24|huegel|see|birke|umgebinde|rad|feld
zittauergebirge|Zittauer Gebirge|SN|50.84|14.75|10|kegel|-|tanne|umgebinde|lok|wald
vogtland|Vogtland|SN, TH|50.45|12.15|22|huegel|see|misch|viadukt|geige|wald
chemnitz|Chemnitz und Zwickau|SN|50.8|12.7|18|huegel|-|laub|burg|lok|stadt
leipzig|Leipzig|SN|51.34|12.37|14|flach|kanal|laub|giebel|kanu|stadt
neuseenland|Leipziger Neuseenland|SN|51.2|12.4|12|flach|see|birke|kirche|segel|see
muldental|Muldental|SN|51.2|12.85|15|huegel|fluss|obst|burg|kanu|stein
thueringerwald|Thüringer Wald|TH|50.65|10.75|30|hoch|-|tanne|schiefer|fuchs|wald
wartburg|Eisenach und Hainich|TH|51.02|10.4|16|huegel|-|laub|burg|luchs|herbst
eichsfeld|Eichsfeld|TH, NI|51.4|10.25|15|huegel|-|feld|fach|schafe|feld
kyffhaeuser|Kyffhäuser|TH|51.4|11.05|14|huegel|-|obst|burg|schafe|stein
erfurt|Erfurt|TH|50.98|11.03|11|flach|fluss|laub|dom|rad|stadt
weimarerland|Weimarer Land|TH|50.95|11.35|11|huegel|fluss|laub|schloss|rad|herbst
saaleland|Saaleland und Jena|TH|50.8|11.6|16|tafel|fluss|laub|burg|kanu|stein
thueringersee|Thüringer Seen|TH|50.55|11.7|14|hoch|see|tanne|schloss|segel|see`.split('\n').map(z => { const [id, name, land, la, lo, r, relief, wasser, gruen, bau, extra, pal] = z.split('|'); return { id, name, land: land.split(', '), la: +la, lo: +lo, r: +r, relief, wasser, gruen, bau, extra, pal }; });
  const LAND = { BW: 'Baden-Württemberg', BY: 'Bayern', BE: 'Berlin', BB: 'Brandenburg', HB: 'Bremen', HH: 'Hamburg', HE: 'Hessen', MV: 'Mecklenburg-Vorpommern', NI: 'Niedersachsen', NW: 'Nordrhein-Westfalen', RP: 'Rheinland-Pfalz', SL: 'Saarland', SN: 'Sachsen', ST: 'Sachsen-Anhalt', SH: 'Schleswig-Holstein', TH: 'Thüringen' };
  // Himmel, fern, mittel, vorn, Akzent, hell, Textfarbe
  const PAL = { wald: ['#dcebe4', '#8fb3a5', '#4f8370', '#23503f', '#c8452b', '#fff', '#23503f'], alpen: ['#d9e9f3', '#8daec6', '#6a9a69', '#2f5f47', '#c23b2e', '#fff', '#2f5f47'], meer: ['#dcedf3', '#8fc3d3', '#3a87a3', '#e6d3a1', '#d9482b', '#fff', '#1f5f78'], ostsee: ['#f6e6d2', '#9accd0', '#3f8c98', '#ecdcb2', '#1f4a6e', '#fff', '#1f5a66'], wein: ['#f8e8cc', '#c9b27a', '#8b9544', '#53622c', '#7a1f3a', '#fff', '#7a1f3a'], heide: ['#f3e4ec', '#c3a0c3', '#96649c', '#6b4272', '#e9a93a', '#fff', '#6b4272'], see: ['#dfeeee', '#96beb6', '#5a9aa0', '#2f6157', '#e9a93a', '#fff', '#24606a'], feld: ['#fcf1d3', '#e4c868', '#a9b554', '#5b7c3a', '#c23b2e', '#fff', '#55702f'], stadt: ['#f7e0cd', '#d3a08a', '#96697a', '#3f3a52', '#ffcf1a', '#fff', '#3f3a52'], herbst: ['#fae5c6', '#dba964', '#b26a38', '#643e2b', '#2f5d62', '#fff', '#643e2b'], stein: ['#ebe3d7', '#c4b299', '#9aa37a', '#536048', '#a8502e', '#fff', '#5c4a36'], obst: ['#f3f0d8', '#c9c98a', '#8aa65a', '#4b6b3a', '#c8452b', '#fff', '#4b6b3a'] };
  const n1 = n => (+n).toFixed(1), P = (d, f, x = '') => `<path d="${d}" fill="${f}"${x}/>`, li = (d, f, w, x = '') => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`, K = (x, y, r, f, m = '') => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${f}"${m}/>`, V = (x, y, b, h, f, r = 0) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(b)}" height="${n1(h)}" fill="${f}"${r ? ` rx="${r}"` : ''}/>`, G = (x, y, s, i, m = '') => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${(+s).toFixed(3)})${m}">${i}</g>`;
  const zufall = t => { let a = 7; for (const c of t) a = (a * 31 + c.charCodeAt(0)) >>> 0; return () => { a = (a * 48271 + 11) % 2147483647; return a / 2147483647; }; };
  const ruecken = (w, y, h, art, r, f, unten = 100) => { const p1 = r() * 6, p2 = r() * 6, k = 1.2 + r() * .8; let d = `M0 ${unten}`; for (let i = 0; i <= 40; i++) { const x = i / 40; d += `L${n1(x * w)} ${n1(y - h * (.5 + .34 * Math.sin(x * k * 6.28 + p1) + .16 * Math.sin(x * k * 13.7 + p2)))}`; } return P(d + `L${n1(w)} ${unten}Z`, f); };

  // ---------- Gelände: füllt den Hintergrund
  const RELIEF = {
    hoch: (w, p, r) => ruecken(w, 58, 30, 0, r, p[1]) + ruecken(w, 68, 24, 0, r, p[2]) + ruecken(w, 82, 14, 0, r, p[3]),
    huegel: (w, p, r) => ruecken(w, 64, 16, 0, r, p[1]) + ruecken(w, 74, 13, 0, r, p[2]) + ruecken(w, 85, 9, 0, r, p[3]),
    flach: (w, p, r) => ruecken(w, 65, 3, 0, r, p[1]) + ruecken(w, 74, 3, 0, r, p[2]) + ruecken(w, 86, 5, 0, r, p[3]),
    duene: (w, p, r) => ruecken(w, 63, 2, 0, r, p[1]) + V(0, 64, w, 36, p[2]) + P(`M0 100V82Q${n1(w * .18)} 72 ${n1(w * .36)} 83T${n1(w * .74)} 84T${n1(w)} 76V100Z`, p[3]),
    klippe: (w, p, r) => V(0, 60, w, 40, p[2]) + P(`M${n1(w)} 100V38L${n1(w * .74)} 40L${n1(w * .66)} 46L${n1(w * .62)} 64L${n1(w * .55)} 70L${n1(w * .52)} 100Z`, '#b5553b') + li(`M${n1(w * .63)} 52H${n1(w)}M${n1(w * .6)} 62H${n1(w)}M${n1(w * .57)} 74H${n1(w)}`, '#f0d9bd', 1.1) + P(`M${n1(w)} 40V33L${n1(w * .75)} 36L${n1(w * .665)} 44L${n1(w * .74)} 42Z`, '#6f9a5a'),
    kreide: (w, p, r) => V(0, 60, w, 40, p[2]) + P(`M${n1(w)} 100V24L${n1(w * .82)} 27L${n1(w * .74)} 40L${n1(w * .7)} 38L${n1(w * .62)} 62L${n1(w * .57)} 66L${n1(w * .5)} 100Z`, '#fbfaf5') + li(`M${n1(w * .84)} 34L${n1(w * .8)} 70M${n1(w * .92)} 32L${n1(w * .9)} 76M${n1(w * .72)} 46L${n1(w * .68)} 76`, '#cfd3cd', 1.2) + P(`M${n1(w)} 28V14Q${n1(w * .9)} 12 ${n1(w * .82)} 22L${n1(w * .73)} 36L${n1(w * .7)} 36Q${n1(w * .74)} 40 ${n1(w * .82)} 30Z`, '#4f7f4a'),
    alpen: (w, p, r) => { const z = (y, h, n, f, kappe) => { let d = `M0 100V${n1(y)}`, s = ''; const b = w / n; for (let i = 0; i < n; i++) { const x = i * b, g = h * (.62 + r() * .38), sx = x + b * (.4 + r() * .2); d += `L${n1(sx)} ${n1(y - g)}L${n1(x + b)} ${n1(y - h * .18 * r())}`; if (kappe) s += P(`M${n1(sx)} ${n1(y - g)}l${n1(-b * .13)} ${n1(g * .27)}l${n1(b * .06)} ${n1(-g * .06)}l${n1(b * .06)} ${n1(g * .1)}l${n1(b * .07)} ${n1(-g * .1)}l${n1(b * .06)} ${n1(g * .05)}Z`, '#fff'); } return P(d + `L${n1(w)} 100Z`, f) + s; }; return z(60, 44, 4, p[1], true) + ruecken(w, 68, 13, 0, r, p[2]) + ruecken(w, 84, 11, 0, r, p[3]); },
    fels: (w, p, r) => { let s = ruecken(w, 62, 14, 0, r, p[1]); const st = '#cdb18a', sc = '#a88a63'; for (const [x, b, h] of [[.5, .07, 44], [.575, .06, 52], [.64, .09, 40], [.76, .05, 48], [.82, .1, 34]]) { const X = x * w, Y = 78 - h; s += P(`M${n1(X)} 82L${n1(X + 1.4)} ${n1(Y + 5)}Q${n1(X + 1)} ${n1(Y)} ${n1(X + 5)} ${n1(Y)}H${n1(X + b * w - 3)}Q${n1(X + b * w + 1)} ${n1(Y + 1)} ${n1(X + b * w - .6)} ${n1(Y + 7)}L${n1(X + b * w + 1.5)} 82Z`, st) + li(`M${n1(X + 3)} ${n1(Y + h * .3)}h${n1(b * w - 6)}M${n1(X + 2.5)} ${n1(Y + h * .62)}h${n1(b * w - 5)}M${n1(X + b * w * .55)} ${n1(Y + 5)}V80`, sc, .9); } return s + ruecken(w, 78, 8, 0, r, p[2]) + ruecken(w, 87, 7, 0, r, p[3]); },
    kegel: (w, p, r) => { const k = (x, y, b, h, f) => P(`M${n1(x - b)} ${y}Q${n1(x - b * .3)} ${n1(y - h * .7)} ${n1(x - b * .13)} ${n1(y - h)}H${n1(x + b * .13)}Q${n1(x + b * .3)} ${n1(y - h * .7)} ${n1(x + b)} ${y}Z`, f); return k(w * .3, 72, w * .28, 34, p[1]) + k(w * .68, 72, w * .24, 44, p[1]) + k(w * .92, 74, w * .2, 26, p[2]) + ruecken(w, 74, 11, 0, r, p[2]) + ruecken(w, 85, 9, 0, r, p[3]); },
    tafel: (w, p, r) => ruecken(w, 60, 8, 0, r, p[1]) + P(`M${n1(w)} 100V36H${n1(w * .72)}Q${n1(w * .62)} 38 ${n1(w * .56)} 50Q${n1(w * .46)} 66 ${n1(w * .3)} 72V100Z`, p[2]) + [[.4, 66, 9], [.47, 60, 11], [.55, 52, 9], [.93, 52, 12]].map(([x, y, k]) => P(`M${n1(w * x)} ${y + 2}l1 ${-k * .7}l2 ${-k * .3}l2.4 ${k * .12}l1.6 ${k * .3}l1.6 ${k * .58}Z`, '#f3eddf') + li(`M${n1(w * x + 3.4)} ${n1(y - k * .6)}l.8 ${n1(k * .6)}`, '#cfc4ae', .6)).join('') + ruecken(w, 85, 9, 0, r, p[3]),
    terrasse: (w, p, r) => { let s = ruecken(w, 62, 14, 0, r, p[1]); for (let i = 0; i < 5; i++) s += P(`M${n1(w * .2 - i * w * .06)} ${n1(56 + i * 8)}Q${n1(w * .6)} ${n1(38 + i * 9)} ${n1(w)} ${n1(46 + i * 9)}V100H0V${n1(76 + i * 4)}Z`, i % 2 ? p[2] : '#a9ad57') + li(`M${n1(w * .2 - i * w * .06)} ${n1(56 + i * 8)}Q${n1(w * .6)} ${n1(38 + i * 9)} ${n1(w)} ${n1(46 + i * 9)}`, '#d8c48c', 1.6); return s + ruecken(w, 92, 6, 0, r, p[3]); }
  };
  // ---------- Wasser: liegt zwischen Mittel- und Vordergrund
  const HELL = '#cfe6ec', wellen = (w, y0, y1, f, r) => { let s = ''; for (let i = 0; i < 9; i++) { const x = r() * w * .9, y = y0 + (y1 - y0) * (i + .5) / 9, l = 5 + r() * 9; s += li(`M${n1(x)} ${n1(y)}q${n1(l / 4)} -1.2 ${n1(l / 2)} 0t${n1(l / 2)} 0`, f, .7, ' opacity=".75"'); } return s; };
  const WASSER = {
    meer: (w, p, r, rel) => rel === 'flach' ? V(0, 66, w, 20, p[2]) + wellen(w, 67, 84, '#fff', r) + P(`M0 100V90Q${n1(w * .3)} 82 ${n1(w * .6)} 88T${n1(w)} 85V100Z`, p[3]) : wellen(w, rel === 'duene' ? 66 : 62, rel === 'duene' ? 76 : 96, '#fff', r),
    see: (w, p, r) => P(`M0 78Q${n1(w * .2)} 73 ${n1(w * .45)} 74T${n1(w)} 76V90Q${n1(w * .7)} 94 ${n1(w * .4)} 91T0 92Z`, '#7fb9c9') + P(`M0 78Q${n1(w * .2)} 73 ${n1(w * .45)} 74T${n1(w)} 76V79Q${n1(w * .6)} 76 0 81Z`, HELL, ' opacity=".6"') + wellen(w, 79, 90, '#fff', r) + P(`M0 100V91Q${n1(w * .25)} 88 ${n1(w * .5)} 93T${n1(w)} 90V100Z`, p[3]),
    maar: (w, p, r) => `<ellipse cx="${n1(w * .42)}" cy="82" rx="${n1(w * .27)}" ry="8.5" fill="${p[3]}"/><ellipse cx="${n1(w * .42)}" cy="82.6" rx="${n1(w * .245)}" ry="6.6" fill="#5fa6bd"/><ellipse cx="${n1(w * .4)}" cy="80.6" rx="${n1(w * .16)}" ry="2.2" fill="${HELL}" opacity=".6"/>`,
    fluss: (w, p, r) => P(`M${n1(w * .4)} 73Q${n1(w * .52)} 75 ${n1(w * .44)} 79Q${n1(w * .2)} 84 ${n1(w * .06)} 100H${n1(w * .5)}Q${n1(w * .46)} 88 ${n1(w * .6)} 81Q${n1(w * .66)} 76 ${n1(w * .46)} 73Z`, '#7fb9c9') + li(`M${n1(w * .44)} 82q3 -1.2 6 0t6 0M${n1(w * .27)} 91q4 -1.4 8 0t8 0`, '#fff', .8),
    kanal: (w, p, r) => P(`M${n1(w * .44)} 74H${n1(w * .49)}L${n1(w * .62)} 100H${n1(w * .16)}Z`, '#7fb9c9') + li(`M${n1(w * .39)} 84h9M${n1(w * .32)} 92h13`, '#fff', .8)
  };
  // ---------- Bewuchs
  const tanne = (x, y, h, f) => P(`M${n1(x)} ${n1(y - h)}l${n1(h * .17)} ${n1(h * .32)}h${n1(-h * .07)}l${n1(h * .16)} ${n1(h * .3)}h${n1(-h * .09)}l${n1(h * .15)} ${n1(h * .28)}h${n1(-h * .64)}l${n1(h * .15)} ${n1(-h * .28)}h${n1(-h * .09)}l${n1(h * .16)} ${n1(-h * .3)}h${n1(-h * .07)}Z`, f) + V(x - h * .03, y - h * .1, h * .06, h * .1, f);
  const baum = (x, y, h, f, st = '#5b4633') => V(x - h * .04, y - h * .45, h * .08, h * .45, st) + K(x, y - h * .66, h * .32, f) + K(x - h * .2, y - h * .5, h * .2, f) + K(x + h * .2, y - h * .52, h * .22, f);
  const reihe = (w, r, y, n, f, frei = [.5, .88]) => { let s = ''; if (w > 320) { n = Math.round(n * w / 190); frei = [2, 2]; } for (let i = 0; i < n; i++) { let x = (i + .2 + r() * .6) / n; if (x > frei[0] && x < frei[1]) continue; s += f(x * w, y + r() * 3, r()); } return s; };
  const GRUEN = {
    tanne: (w, p, r) => reihe(w, r, 72, 22, (x, y, q) => tanne(x, y, 9 + q * 7, p[2])) + reihe(w, r, 93, 13, (x, y, q) => tanne(x, y, 17 + q * 13, p[3])), misch: (w, p, r) => reihe(w, r, 74, 16, (x, y, q) => q > .5 ? tanne(x, y, 9 + q * 6, p[2]) : baum(x, y, 9 + q * 6, p[2])) + reihe(w, r, 93, 10, (x, y, q) => q > .45 ? tanne(x, y, 16 + q * 12, p[3]) : baum(x, y, 15 + q * 10, p[3], '#3a2d22')),
    laub: (w, p, r) => reihe(w, r, 76, 14, (x, y, q) => baum(x, y, 8 + q * 5, p[2])) + reihe(w, r, 93, 9, (x, y, q) => baum(x, y, 14 + q * 10, p[3], '#3a2d22')), weide: (w, p, r) => reihe(w, r, 92, 7, (x, y, q) => V(x - 1, y - 9, 2, 9, '#4b3a2b') + [-4, -2, 0, 2, 4].map(k => li(`M${n1(x)} ${n1(y - 9)}q${k * .8} -7 ${k * 1.5} -1`, p[2], 1.3)).join('')),
    birke: (w, p, r) => reihe(w, r, 93, 13, (x, y, q) => { const h = 17 + q * 9; return V(x - .6, y - h, 1.2, h, '#f4f1ea') + li(`M${n1(x - .6)} ${n1(y - h * .4)}h.8M${n1(x)} ${n1(y - h * .6)}h.6`, '#3a3a3a', .4) + K(x, y - h, h * .2, p[2]) + K(x - 1.6, y - h * .82, h * .15, p[2]) + K(x + 1.7, y - h * .84, h * .16, p[2]); }),
    obst: (w, p, r) => reihe(w, r, 92, 9, (x, y, q) => { const h = 13 + q * 4; return baum(x, y, h, p[2]) + [[-.15, .6], [.12, .75], [.2, .5], [-.05, .5], [0, .85]].map(([a, b]) => K(x + a * h, y - b * h, .8, '#d9482b')).join(''); }),
    reben: (w, p, r) => { let s = ''; for (let i = 0; i < 9; i++) { const x0 = w * (.02 + i * .052), y0 = 70 + Math.abs(i - 4) * .6; s += li(`M${n1(x0 + 10)} ${n1(y0)}L${n1(x0 - 6 + i * .8)} 92`, p[3], 1.5, ' stroke-dasharray=".1 2.7"'); } return s; },
    hopfen: (w, p, r) => { let s = ''; for (let i = 0; i < 8; i++) { const x = w * (.03 + i * .058), h = 25 - (i % 2) * 2; s += V(x - .4, 92 - h, .8, h, '#7a6248') + li(`M${n1(x)} 90Q${n1(x + 1.6)} ${n1(92 - h * .5)} ${n1(x)} ${n1(93 - h)}`, p[2], 3.2) + K(x + 1.2, 92 - h * .55, .9, '#d7dc8a') + K(x - 1, 92 - h * .3, .9, '#d7dc8a'); } return s + li(`M${n1(w * .02)} 67.5H${n1(w * .45)}`, '#7a6248', .5); },
    heide: (w, p, r) => { let s = ''; for (let i = 0; i < 90; i++) s += K(r() * w, 76 + r() * 22, .8 + r() * 1.1, i % 3 ? '#c06ac0' : '#a34ea6'); return s + reihe(w, r, 92, 9, (x, y, q) => `<ellipse cx="${n1(x)}" cy="${n1(y - 7 - q * 3)}" rx="${n1(1.7 + q)}" ry="${n1(7 + q * 3)}" fill="#3f5b46"/>`); },
    heide2: (w, p, r) => reihe(w, r, 92, 9, (x, y, q) => `<ellipse cx="${n1(x)}" cy="${n1(y - 5 - q * 3)}" rx="${n1(1.5 + q)}" ry="${n1(5 + q * 3)}" fill="#33493a"/>`) + reihe(w, r, 95, 5, (x, y, q) => P(`M${n1(x - 3)} ${n1(y)}l1 -2.4l3 -.6l2 3Z`, '#efe8da')),
    feld: (w, p, r) => P(`M0 82Q${n1(w * .25)} 76 ${n1(w * .5)} 82L${n1(w * .4)} 96H0Z`, '#ecc94f') + li(`M${n1(w * .06)} 81L0 88M${n1(w * .14)} 80L${n1(w * .05)} 94M${n1(w * .23)} 79.6L${n1(w * .16)} 95M${n1(w * .32)} 80L${n1(w * .27)} 95M${n1(w * .41)} 81L${n1(w * .36)} 95`, '#c9a42f', .8) + reihe(w, r, 77, 8, (x, y, q) => baum(x, y, 6 + q * 4, p[2])),
    raps: (w, p, r) => P(`M0 80Q${n1(w * .3)} 73 ${n1(w * .56)} 81L${n1(w * .5)} 97H0Z`, '#f3d21f') + li(`M0 86Q${n1(w * .3)} 79 ${n1(w * .54)} 86M0 92Q${n1(w * .3)} 86 ${n1(w * .52)} 92`, '#d8b60c', .8) + reihe(w, r, 76, 7, (x, y, q) => baum(x, y, 6 + q * 4, p[2])),
    wiese: (w, p, r) => { let s = ''; for (let i = 0; i < 26; i++) { const x = r() * w, y = 87 + r() * 11; s += K(x, y, .6, i % 3 ? '#fff' : '#ffd84a'); } return s + reihe(w, r, 80, 7, (x, y, q) => baum(x, y, 8 + q * 4, p[2])); },
    gras: (w, p, r) => { let s = ''; for (let i = 0; i < 34; i++) { const x = r() * w * (i % 2 ? .4 : 1), y = 90 + r() * 9, k = r() * 3 - 1; s += li(`M${n1(x)} ${n1(y)}q${n1(k)} -4 ${n1(k * 2)} -6M${n1(x + 1)} ${n1(y)}q${n1(k * .6)} -3 ${n1(k)} -5`, '#8f9a4c', .6); } return s; },
    schilf: (w, p, r) => { let s = ''; for (let i = 0; i < 30; i++) { const x = w * (i % 2 ? r() * .3 : .86 + r() * .14), y = 99, h = 13 + r() * 9; s += li(`M${n1(x)} ${y}q.6 ${n1(-h * .6)} 0 ${n1(-h)}`, p[3], .8) + (i % 3 ? '' : V(x - .7, y - h - 3, 1.4, 4, '#6b4a2f', .7)); } return s; }, '-': () => ''
  };
  // ---------- Bauweise: Fußpunkt links unten bei 0/0, Höhe etwa 30
  const D = '#2b2a2f', fe = (l, f = '#ffd76a') => l.map(([x, y, b = 2.4, h = 3]) => V(x, -y - h, b, h, f)).join(''), zin = (x, y, b, f, k = 2) => { let s = ''; for (let i = 0; i < b / (2 * k); i++) s += V(x + i * 2 * k, y - k, k, k + .1, f); return s; };
  const BAU = {
    hof: p => P('M2 0V-10H42V0Z', '#8a5a36') + P('M-3 -8L8 -27Q22 -31 36 -27L47 -8Q22 -14 -3 -8Z', '#5b4a3f') + li('M2 -13.5Q22 -18 42 -13.5', '#d8b48a', 1) + fe([[7, 3], [13, 3], [19, 3], [25, 3], [31, 3]]) + V(36, -8, 4, 8, '#4a2f1c') + li('M5 -1.6H34', '#c8452b', 1.6, ' stroke-dasharray=".1 2.6"'),
    fach: p => V(0, -18, 28, 18, '#f8f1e2') + P('M-3 -18L14 -32L31 -18Z', '#a3452c') + li('M0 0V-18H28V0M0 -9H28M9.3 0V-18M18.6 0V-18M0 -9L9.3 -18M28 -9L18.6 -18M0 0L9.3 -9M28 0L18.6 -9', '#5a3a26', 1.4) + fe([[11.8, 11], [2.6, 11], [22, 11], [12.6, 21, 2.8, 3.4]]) + V(11.6, -7, 4.6, 7, '#5a3a26'),
    reet: p => V(1, -9, 36, 9, '#f8f3ea') + P('M-4 -7Q-2 -26 10 -27H28Q40 -26 42 -7Q19 -11 -4 -7Z', '#8c7a5c') + P('M8 -27Q19 -30.5 30 -27L29 -24.6Q19 -27.6 9 -24.6Z', '#6d5d43') + P('M13 -9V-17Q19 -23 25 -17V-9Z', '#f8f3ea') + V(16.8, -8, 4.4, 8, p[4]) + fe([[4.5, 2.6], [10, 2.6], [25.6, 2.6], [31, 2.6], [17.4, 11, 3.2, 3.4]], '#9cc4d6'),
    turm: p => P('M3 0L5.6 -36H13.4L16 0Z', '#fff') + P('M3.6 -8L4.35 -18H14.65L15.4 -8ZM5 -27L5.6 -36H13.4L14 -27Z', p[4] === '#1f4a6e' ? '#c8452b' : p[4]) + V(4.2, -38, 10.6, 2.2, D) + V(6, -43.4, 7, 5.6, '#ffe48a') + P('M5 -43.2L9.5 -48L14 -43.2Z', D) + P('M13 -41L34 -46V-36Z', '#ffe48a', ' opacity=".45"') + V(8, -5, 3, 5, D) + V(18, -7, 11, 7, '#f8f3ea') + P('M16.6 -7L23.5 -12L30.4 -7Z', '#a3452c'),
    muehle: p => P('M5 0L8 -25H20L23 0Z', '#8c5a3c') + P('M7 -25Q14 -33 21 -25Z', D) + V(3, -9, 22, 1.4, '#efe6d2') + fe([[12.6, 13], [12.6, 19]]) + V(12, -6, 4, 6, D) + `<g transform="translate(14 -27) rotate(24)">${[0, 90, 180, 270].map(a => `<g transform="rotate(${a})">${li('M0 0V-19', '#efe6d2', 1.1)}${V(.4, -18.5, 4, 14, '#efe6d2')}${li('M.4 -15H4.4M.4 -11.5H4.4M.4 -8H4.4', '#8c7a5c', .5)}</g>`).join('')}${K(0, 0, 1.4, D)}</g>`,
    burg: p => { const s = '#b9a892', d = '#8f7f6b'; return P('M-6 0Q4 -10 12 -10H34Q44 -8 50 0Z', '#6f7a58') + V(6, -22, 32, 13, s) + zin(6, -22, 32, s) + V(10, -38, 8, 29, d) + zin(10, -38, 8, d, 1.3) + V(28, -31, 7, 22, d) + P('M26.6 -31L31.5 -40L36.4 -31Z', '#8a3b2c') + V(19.4, -16, 5, 7, D) + fe([[12.8, 26, 2, 3], [30.4, 22, 2, 3], [8, 13, 2, 2.6]], '#ffe48a') + li('M31.5 -40V-45', D, .6) + P('M31.5 -45H36L34.6 -43.6L36 -42.2H31.5Z', p[4]); },
    ruine: p => { const s = '#b9a892', d = '#94846f'; return P('M-6 0Q6 -11 20 -11T44 0Z', '#6f7a58') + P('M8 -10V-27L10 -25L12 -31L15 -28V-10Z', s) + P('M22 -10V-20L25 -18L28 -22L33 -17V-10Z', s) + V(14, -36, 7, 26, d) + P('M14 -36V-39H16V-37H18.4V-40H21V-36Z', d) + P('M25 -10V-14Q27 -17 29 -14V-10Z', D) + V(16.4, -31, 2, 3.4, D); },
    schloss: p => { const m = '#f3e3b8'; return V(4, -14, 42, 14, m) + V(-3, -20, 9, 20, m) + V(44, -20, 9, 20, m) + P('M4 -14L7 -20H43L46 -14Z', '#6b5560') + P('M-4.4 -20L1.5 -29L7.4 -20ZM42.6 -20L48.5 -29L54.4 -20Z', '#6b5560') + P('M19 -14V-19L25 -24L31 -19V-14Z', m) + fe([[8, 8], [13, 8], [18, 8], [29.4, 8], [34.4, 8], [39.4, 8], [8, 2.4], [13, 2.4], [34.4, 2.4], [39.4, 2.4], [0, 11], [0, 4], [47.4, 11], [47.4, 4]], '#8aa9bd') + V(22.6, -7, 5, 7, '#6b4a2f') + li('M1.5 -29V-33M48.5 -29V-33', D, .6); },
    wasser: p => P('M-8 1H58V7H-8Z', '#7fb9c9') + BAU.schloss(p).replace(/#f3e3b8/g, '#b5614a') + li('M-4 4h9M16 5h11M38 3.6h10', '#fff', .8),
    zwiebel: p => V(12, -15, 24, 15, '#fbf6ea') + P('M10 -15L15 -23H38V-15Z', '#a3452c') + V(2, -33, 11, 33, '#fbf6ea') + P('M1 -33H14V-35H1ZM3 -35Q0 -41 5.6 -43.4Q7.4 -45 7.5 -49Q7.6 -45 9.4 -43.4Q15 -41 12 -35Z', '#4d7a6c') + li('M7.5 -49V-53M6 -51.4H9', D, .6) + K(7.5, -28, 2.2, D) + K(7.5, -28, 1.6, '#fff') + fe([[17, 4, 2.4, 6], [23, 4, 2.4, 6], [29, 4, 2.4, 6], [6.3, 14, 2.4, 4]], '#8aa9bd'),
    kirche: p => V(11, -14, 24, 14, '#efe6d6') + P('M9 -14L14 -23H37L37 -14Z', '#7a4a3a') + V(2, -26, 10, 26, '#efe6d6') + P('M.8 -26L7 -49L13.2 -26Z', '#56606b') + li('M7 -49V-52.4M5.6 -51H8.4', D, .6) + fe([[16, 3.6, 2.4, 6], [22, 3.6, 2.4, 6], [28, 3.6, 2.4, 6], [5.8, 17, 2.4, 4]], '#8aa9bd') + V(5.2, -6, 3.8, 6, '#5a3a26'),
    dom: p => { const m = '#c9b9a4', t = x => V(x, -34, 9, 34, m) + P(`M${x - .8} -34L${x + 4.5} -53L${x + 9.8} -34Z`, '#6f7d78') + fe([[x + 3.2, 24, 2.6, 6], [x + 3.2, 12, 2.6, 6]], '#6d6257'); return V(19, -20, 28, 20, m) + P('M18 -20L22 -29H49V-20Z', '#6f7d78') + t(0) + t(14) + P('M8.6 0V-27L11.5 -31L14.4 -27V0Z', m) + K(11.5, -20, 2.4, '#8aa9bd') + P('M9.6 0V-7Q11.5 -10.5 13.4 -7V0Z', '#4b3a2b') + fe([[25, 5, 2.6, 9], [32, 5, 2.6, 9], [39, 5, 2.6, 9]], '#8aa9bd'); },
    back: p => { const z = '#b2553b', g = (x, b, h) => { let s = V(x, -h, b, h, z), k = b / 5; for (let i = 0; i < 5; i++) { const hh = [3, 7, 11, 7, 3][i]; s += V(x + i * k, -h - hh, k, hh + .2, z) + V(x + i * k + k * .28, -h - hh + 1.4, k * .44, hh, '#f0dcc6'); } return s; }; return g(0, 13, 17) + g(13.6, 11, 14) + g(25.2, 12, 18) + fe([[2.6, 10], [8, 10], [2.6, 4], [15.6, 7], [20, 7], [27.6, 11], [32.4, 11], [32.4, 4]], '#ffe48a') + V(7.6, -6, 3.6, 6, D) + V(17, -5, 3.4, 5, D) + V(27.4, -6, 3.4, 6, D); },
    giebel: p => [['#e7b04b', 0, 11, 19], ['#c8694b', 11, 10, 23], ['#8fae9c', 21, 11, 17], ['#efe0c0', 32, 10, 21]].map(([f, x, b, h]) => P(`M${x} 0V${-h}L${x + b / 2} ${-h - 9}L${x + b} ${-h}V0Z`, f) + fe([[x + 1.8, h - 5], [x + b - 4.2, h - 5], [x + 1.8, h - 11], [x + b - 4.2, h - 11], [x + b / 2 - 1.2, h + .6]], '#4a5562') + V(x + b / 2 - 1.6, -4.6, 3.2, 4.6, '#4b3a2b')).join(''),
    speicher: p => [[0, 15, 25], [15, 13, 21], [28, 15, 27]].map(([x, b, h]) => P(`M${x} 0V${-h}L${x + 3} ${-h - 4}L${x + b / 2} ${-h - 11}L${x + b - 3} ${-h - 4}L${x + b} ${-h}V0Z`, '#a34a34') + fe([4, 10, 16].flatMap(y => [[x + 2, y, 2, 3.4], [x + b - 4, y, 2, 3.4], [x + b / 2 - 1.2, y, 2.4, 4]]), '#f3d9a8')).join('') + V(-3, -1.4, 49, 1.8, '#6b5a4a') + li('M21.5 -30h5v6', '#4a3a30', .8),
    foerder: p => li('M8 0L15 -36H21L28 0M10.4 -12H25.6M12.6 -23H23.4M10.4 -12L23.4 -23M25.6 -12L12.6 -23M21 -34L42 0', '#4a4f57', 1.7) + K(18, -38, 6, '#4a4f57') + K(18, -38, 4.4, p[0]) + li('M18 -43V-33M13 -38H23M14.5 -41.5L21.5 -34.5M21.5 -41.5L14.5 -34.5', '#4a4f57', .8) + V(30, -13, 18, 13, '#a34a34') + P('M29 -13L39 -20L49 -13Z', '#5b3a33') + fe([[33, 5], [38, 5], [43, 5]]),
    schiefer: p => V(0, -18, 30, 18, '#4f5a63') + P('M-3 -18L6 -31H24L33 -18Z', '#39424a') + [[3, 10], [10, 10], [17, 10], [24, 10], [3, 2.6], [24, 2.6]].map(([x, y]) => V(x - .7, -y - 4.7, 4.4, 5.4, '#fff') + V(x, -y - 4, 3, 4, '#a9c6d3') + V(x - 1.9, -y - 4.7, 1.2, 5.4, '#3f7a52') + V(x + 3.7, -y - 4.7, 1.2, 5.4, '#3f7a52')).join('') + V(12, -7.6, 5.6, 7.6, '#fff') + V(12.9, -6.8, 3.8, 6.8, '#3f7a52') + V(22, -34, 3.4, 6, '#8a4a38'),
    winzer: p => V(0, -14, 34, 14, '#f1dfb9') + P('M-2 -14L4 -23H30L36 -14Z', '#a3452c') + P('M20 0V-7Q24 -12 28 -7V0Z', '#6b4a2f') + li('M20 -7Q24 -12 28 -7', '#b5a58c', 1) + fe([[3.4, 5], [9, 5], [14.6, 5]], '#8aa9bd') + V(5, -4, 9, .01, D) + li('M17 -2Q18 -12 30 -13', '#5f7a3a', 1.6) + K(18, -8, 1, '#7a1f3a') + K(23, -12, 1, '#7a1f3a') + K(40, -3.4, 3.4, '#9a6b42') + li('M37 -3.4H43', '#5a3a26', .8),
    stadttor: p => V(8, -30, 14, 30, '#cdb18a') + P('M6 -30L15 -43L24 -30Z', '#a3452c') + P('M11 0V-8Q15 -14 19 -8V0Z', D) + K(15, -24, 3, '#fff') + li('M15 -24V-26M15 -24H16.6', D, .6) + V(-8, -11, 16, 11, '#bfa27c') + V(22, -11, 18, 11, '#bfa27c') + zin(-8, -11, 16, '#bfa27c', 1.6) + zin(22, -11, 18, '#bfa27c', 1.6) + li('M15 -43V-46', D, .6),
    umgebinde: p => V(0, -10, 34, 10, '#6b4a2f') + li('M0 -2.4H34M0 -5H34M0 -7.6H34', '#8a6444', .7) + V(-.5, -19, 35, 9, '#f8f1e2') + li('M-.5 -10H34.5M-.5 -19H34.5M5 -10V-19M12 -10V-19M20 -10V-19M27 -10V-19M-.5 -14.4H34.5', '#4a3a30', 1) + P('M-3 -19L4 -30H30L37 -19Z', '#4f5a63') + li('M2 0V-9Q5.5 -12.4 9 -9V0M9 -9Q12.5 -12.4 16 -9V0', '#efe0c4', 1.3) + fe([[3.8, 2.6, 3, 3.6], [11, 2.6, 3, 3.6], [22, 11.6], [14.6, 11.6]]) + V(22, -7.6, 5, 7.6, p[4]),
    alm: p => V(0, -11, 32, 11, '#7a4f2f') + li('M0 -2.8H32M0 -5.6H32M0 -8.4H32', '#9a6b42', .7) + P('M-5 -9L16 -21L37 -9L36 -7.2L16 -18.4L-4 -7.2Z', '#4a3a30') + P('M0 -11L16 -19.4L32 -11Z', '#8a5a36') + fe([[4, 4], [24, 4], [14.6, 12]]) + V(13.4, -7.6, 5, 7.6, '#4a2f1c') + li('M3 -3.2H8M23 -3.2H28', '#d9482b', 1.4) + li('M-3 -8.6l3 -1M8 -14.6l3 -1.6', '#b9b2a4', 1.6),
    bauern: p => V(0, -10, 40, 10, '#fbf6ea') + V(0, -19, 40, 9, '#8a5a36') + P('M-5 -17L20 -30L45 -17L44 -15L20 -27.4L-4 -15Z', '#5b4a3f') + P('M0 -19L20 -28.4L40 -19Z', '#8a5a36') + V(-1.6, -12.4, 43.2, 2.6, '#6b4327') + li('M0 -13.4H40', '#d9482b', 2, ' stroke-dasharray=".1 2.8"') + fe([[4, 3], [11, 3], [27, 3], [33.4, 3], [6, 14.6], [14, 14.6], [23.6, 14.6], [31.6, 14.6]], '#a9c6d3') + V(17.6, -7.4, 5, 7.4, '#5a3a26'),
    villa: p => V(0, -21, 34, 21, '#fffdf6') + P('M-2 -21L5 -28H29L36 -21Z', '#7d8f99') + V(2, -30, 7, 9, '#fffdf6') + P('M.8 -30L5.5 -38L10.2 -30Z', '#7d8f99') + li('M10 -11H34M10 -20H34M10 0V-20M18 0V-20M26 0V-20M33.6 0V-20', '#d8d2c2', 1.3) + li('M10 -13.4H34M10 -2.6H34', '#d8d2c2', .7) + fe([[12.8, 13.8, 2.6, 4], [20.8, 13.8, 2.6, 4], [28.6, 13.8, 2.6, 4], [12.8, 3.4, 2.6, 5], [28.6, 3.4, 2.6, 5], [3.6, 14], [3.6, 4], [4.2, 23]], '#8fb7c9') + V(20.4, -7, 3.6, 7, '#8fb7c9'),
    wassermuehle: p => V(8, -15, 24, 15, '#efe6d6') + P('M6 -15L12 -25H30L35 -15Z', '#a3452c') + fe([[13, 8], [20, 8], [26, 8], [26, 2]]) + V(18, -7, 4.6, 7, '#5a3a26') + `<g transform="translate(5 -6)">${K(0, 0, 8.4, '#6b4a2f')}${K(0, 0, 6.4, '#b9d9e2')}${li('M-8 0H8M0 -8V8M-5.7 -5.7L5.7 5.7M5.7 -5.7L-5.7 5.7', '#6b4a2f', 1.2)}</g>` + P('M-6 1H14V4H-6Z', '#7fb9c9'),
    blockhaus: p => V(0, -11, 34, 11, '#7a5636') + li('M0 -2.8H34M0 -5.6H34M0 -8.4H34', '#5a3d25', .7) + P('M-3 -9Q0 -23 8 -24H26Q34 -23 37 -9Q17 -13 -3 -9Z', '#a08d66') + li('M7 -24L4 -28M9 -24L12 -28M25 -24L22 -28M27 -24L30 -28', '#5a3d25', 1.1) + [[5, 3.4], [25.6, 3.4]].map(([x, y]) => V(x - .7, -y - 4.4, 4.4, 5, '#fff') + V(x, -y - 3.8, 3, 3.8, '#8fb7c9')).join('') + V(14.6, -7.6, 5, 7.6, '#3f6f8a'),
    bootshaus: p => li('M3 6V-3M12 6V-3M21 6V-3M30 6V-3', '#5a4632', 1.3) + V(0, -13, 34, 11, '#a34a34') + P('M-3 -12L17 -24L37 -12L35.6 -10L17 -21.4L-1.6 -10Z', '#4b3a30') + P('M0 -13L17 -22.4L34 -13Z', '#b65a40') + V(5, -10, 10, 8, D) + V(20, -9.6, 3.6, 4, '#fff') + V(26, -9.6, 3.6, 4, '#fff') + V(-6, -3, 46, 1.4, '#8a7052'),
    feldstein: p => { let s = V(9, -14, 24, 14, '#a79c8c') + V(0, -25, 11, 25, '#a79c8c'); for (const [x, y] of [[2, 4], [6, 7], [3, 11], [7, 14], [2, 18], [6, 21], [13, 4], [18, 8], [23, 3], [28, 7], [15, 11], [25, 11]]) s += `<ellipse cx="${x + 1}" cy="${-y}" rx="1.7" ry="1.1" fill="#c9bfae"/>`; return s + P('M7.6 -14L13 -23H35L35 -14Z', '#a3452c') + P('M-1.4 -25L5.5 -34L12.4 -25Z', '#a3452c') + P('M15 -4V-8Q16.4 -10 17.8 -8V-4ZM22 -4V-8Q23.4 -10 24.8 -8V-4ZM29 -4V-8Q30.4 -10 31.8 -8V-4Z', D) + li('M5.5 -34V-37.6', D, .6); },
    viadukt: p => { let s = V(-8, -26, 60, 4, '#a34a34'); for (let i = 0; i < 6; i++) s += V(-8 + i * 11.2, -26, 3.4, 27, '#a34a34') + P(`M${n1(-4.6 + i * 11.2)} -10Q${n1(-.7 + i * 11.2)} -16 ${n1(3.2 + i * 11.2)} -10V-12.4H${n1(-4.6 + i * 11.2)}Z`, '#a34a34') + P(`M${n1(-4.6 + i * 11.2)} -19V-22.2H${n1(3.2 + i * 11.2)}V-19Q${n1(-.7 + i * 11.2)} -24.4 ${n1(-4.6 + i * 11.2)} -19Z`, '#a34a34'); return s + V(-8, -27.6, 60, 1.8, '#d9a88f'); },
    hochhaus: p => [['#7d8ba3', 0, 9, 30], ['#5f6f8c', 10, 8, 40], ['#93a2b8', 19, 10, 24], ['#4f5d78', 30, 7, 35]].map(([f, x, b, h]) => { let s = V(x, -h, b, h, f); for (let y = 3; y < h - 3; y += 3.4) s += V(x + 1.2, -y - 1.6, b - 2.4, 1.2, '#ffe48a'); return s; }).join('') + BAU.giebel(p).replace(/^/, '<g transform="translate(38 0) scale(.5)">') + '</g>',
    berlin: p => [['#c8694b', -6, 10, 14], ['#e7c58a', 4, 10, 17], ['#8fae9c', 26, 11, 15], ['#d99a62', 37, 10, 18]].map(([f, x, b, h]) => V(x, -h, b, h, f) + V(x - .6, -h - 1.4, b + 1.2, 1.6, '#6b5560') + fe([[x + 1.6, h - 5], [x + b - 4, h - 5], [x + 1.6, h - 11], [x + b - 4, h - 11]], '#4a5562')).join('') + V(15, -23, 10, 23, '#b2553b') + V(14.4, -24.4, 11.2, 1.8, '#8a3b2c') + fe([[16.6, 14], [21, 14], [16.6, 7], [21, 7]], '#ffe48a') + li('M20 -24.4V-32', D, .7) + V(-10, -1.2, 60, 1.6, '#6b5a4a')
  };
  // ---------- Typisches: Fußpunkt in der Mitte bei 0/0, Höhe etwa 12
  const schaf = (x, y, s, f = '#fff') => G(x, y, s, li('M-3 0V-3M-1 0V-3M2 0V-3M4 0V-3', D, .9) + K(-2.4, -5, 2.6, f) + K(1, -6, 3, f) + K(4, -4.8, 2.4, f) + K(.6, -3.8, 2.8, f) + `<ellipse cx="-5.4" cy="-6.4" rx="1.6" ry="2" fill="${D}"/>`);
  const EXTRA = {
    schafe: p => schaf(-8, 0, 1) + schaf(4, 1.6, 1.15) + schaf(15, -.6, .9), kuh: p => li('M-6 0V-5M-3.4 0V-5M4.4 0V-5M7 0V-5', '#7a5230', 1.5) + P('M-8 -4V-11Q-7 -13 -4 -12.6H6Q9 -12.4 9 -9V-4Z', '#a8743f') + P('M-8 -10L-13 -12.4L-14 -8.4L-10.4 -6.6L-7 -7Z', '#a8743f') + P('M-14.4 -10L-15.4 -8L-12.6 -7L-11.6 -9Z', '#f1dcc0') + li('M-12 -12.6L-13.6 -14.6M-10 -12.4L-9.4 -14.6', '#efe6d2', .9) + K(-12, -10.6, .5, D) + li('M9 -10.6Q11 -7 10 -4', '#7a5230', .8) + K(-9, -5.4, 1, '#ffcf1a'),
    segel: p => P('M-11 -2.4H11L8 1.6H-7.6Z', '#fff') + li('M0 -2.4V-23', '#6b4a2f', .9) + P('M1 -22L11 -4H1Z', p[4]) + P('M-1 -19L-9 -4H-1Z', '#fff'), kutter: p => P('M-15 -5H14L18 -8L15 1.6H-12Z', p[4] === '#ffcf1a' ? '#c8452b' : p[4]) + V(-6, -12, 10, 7, '#fff') + V(-7, -13.4, 12, 1.6, '#4a5562') + fe([[-4.4, 7.4, 2.4, 2.4], [-.6, 7.4, 2.4, 2.4]], '#8fb7c9') + li('M8 -5V-20M8 -19L17 -8M8 -17L-3 -13', '#4b3a30', .8) + li('M-14 -2.6H15', '#fff', .7),
    kahn: p => P('M-20 -3.6Q0 -.6 20 -3.6L17 .8Q0 2.4 -17 .8Z', '#5a4030') + V(-9, -5.4, 5, 2.6, '#8a5a36') + V(-1, -5.2, 5, 2.6, '#8a5a36') + K(13, -13.4, 1.7, '#e8b98f') + P('M11 -12H15L15.6 -3H10.6Z', p[4]) + P('M10.6 -14.4H15.4L14.6 -16.4H11.4Z', D) + li('M14.6 -10L20 -20M14.6 -10L10 4', '#8a6a48', .8), floss: p => [0, 1, 2, 3].map(i => V(-16, -1 - i * 1.9, 32, 1.6, i % 2 ? '#a8743f' : '#8a5a36', .8)).join('') + K(4, -17, 1.7, '#e8b98f') + P('M2 -15.6H6L6.6 -6.6H1.4Z', p[4]) + li('M5 -13L12 -22M5 -13L0 1', '#6b4a2f', .8),
    kanu: p => P('M-15 -3Q0 1 15 -3Q13 2 0 2.2T-15 -3Z', p[4]) + K(-3, -9.4, 1.6, '#e8b98f') + P('M-5.4 -8H-1L0 -1H-6Z', '#fff') + li('M-7 -13L4 2', '#8a5a36', .9) + P('M-8.4 -15L-6.4 -13.6L-6.6 -11.4L-9 -13Z', '#8a5a36'), rad: p => { const f = '#2b2a2f'; return K(-7, -4.6, 4.4, 'none', ` stroke="${f}" stroke-width="1"`) + K(7, -4.6, 4.4, 'none', ` stroke="${f}" stroke-width="1"`) + li('M-7 -4.6L-3 -12H5L-.6 -4.6H-7M-3 -12L-.6 -4.6M7 -4.6L4.4 -14.4H7.4M-4.8 -13H-1.6', p[4] === '#ffcf1a' ? '#c8452b' : p[4], 1.2); },
    korb: p => P('M-8 0V-13Q-8 -19 0 -19Q9 -19 9 -12V0Z', '#fff') + P('M-8 -10V-13Q-8 -19 0 -19Q9 -19 9 -12V-10Z', p[4]) + li('M-4.6 -18V-10M-1 -19V-10M2.8 -19V-10M6.4 -17V-10', '#fff', 1.2) + V(-6.4, -9.6, 14, 5, '#f0e2c0') + li('M-8 -4H9M-8 0H9', '#8a7052', .9), robbe: p => P('M-13 0Q-11 -5 -4 -6Q4 -8 7 -12Q9 -15 12 -13Q14 -11 12 -8Q9 -1 0 0Z', '#6b7480') + P('M-13 0L-17 -3L-15 1ZM2 -1L6 1.6L7 -1Z', '#565f6b') + K(11.4, -12, .6, D),
    moewe: p => li('M-10 -22q4 -4 7 0q3 -4 7 0M6 -30q3 -3 5 0q2 -3 5 0M-16 -34q2.4 -2.4 4 0q1.6 -2.4 4 0', '#4a5562', .9) + li('M-1 0V-3.4M1.4 0V-3.4', '#e9a93a', .8) + P('M-6 -5Q0 -10 6 -6L9 -4Q2 -2 -3 -3Z', '#fff') + K(-5.4, -7, 2, '#fff') + P('M-7.2 -7L-10 -6.2L-7 -6Z', '#e9a93a') + P('M0 -6.6Q5 -8 9 -4L2 -4.4Z', '#9aa5b1'),
    storch: p => li('M-1.4 0V-9M1.4 0V-9', '#d9482b', .9) + P('M-5 -10Q0 -15 7 -12L11 -8Q3 -7 -3 -8Z', '#fff') + P('M4 -12L11 -8L5 -8.4Z', D) + li('M-3.6 -10Q-7 -14 -6 -19', '#fff', 2.2) + K(-6, -19.6, 1.8, '#fff') + P('M-7.4 -20L-14.6 -17.6L-7 -18.4Z', '#d9482b') + K(-6.4, -20, .4, D), kranich: p => li('M-1 0V-11M2 0V-11', '#4a5562', .9) + P('M-6 -12Q1 -18 9 -13Q13 -9 11 -6Q7 -10 0 -10Z', '#9aa5b1') + li('M-5 -12Q-9 -17 -6 -23', '#4a5562', 1.7) + K(-6, -23.6, 1.6, '#4a5562') + K(-5.8, -24.6, .8, '#d9482b') + P('M-7 -24L-12.6 -22.4L-7 -22.8Z', '#8a7052'),
    pferd: p => li('M-6 0L-5.4 -7M-3 0V-7M5 0V-7M8 0L7.4 -7', '#6b4327', 1.4) + P('M-7 -6Q-8 -13 -4 -13H5Q10 -13 9.4 -6Q2 -8 -7 -6Z', '#8a5632') + P('M-7 -9L-12 -19L-10 -21L-15 -17L-13.6 -14.6L-10.6 -15.4L-3 -12Z', '#8a5632') + li('M-10 -20Q-6 -17 -4 -12.6M9 -12Q13 -9 11.6 -4', '#3b2a1e', 1.6), hirsch: p => li('M-4.6 0L-4 -8M-2 0V-8M4 0V-8M6.6 0L6 -8', '#b98048', 1.1) + P('M-6 -7Q-7 -13 -3 -13H5Q8.6 -12.6 8 -7Q1 -9 -6 -7Z', '#d9a066') + P('M-5 -10L-8.4 -18L-6 -19L-10.6 -17L-9.6 -15L-7 -15.4L-2.6 -11Z', '#d9a066') + li('M-7 -19Q-10 -23 -9 -28M-9.4 -23.6L-13 -26M-6 -19Q-3 -22 -2.6 -27M-3.6 -22.6L0 -25', '#f0dcc0', .9),
    steinbock: p => li('M-4 0L-3.6 -7M-1.4 0V-7M4 0V-7M6 0L5.6 -7', '#6b5a48', 1.3) + P('M-6 -6Q-7 -12 -3 -12H5Q8 -12 7.4 -6Z', '#8f7c66') + P('M-5 -8L-8 -14L-6 -16.4L-11 -13.4L-9.6 -11L-6 -11.4Z', '#8f7c66') + li('M-6.6 -16Q-6 -23 1 -24M-7.6 -15.6Q-8 -21 -3 -23.6', '#4b3a2b', 1.3), luchs: p => li('M-5 0V-5M-2.6 0V-5M3.6 0V-5M6 0V-5', '#a87b4c', 1.5) + P('M-7 -4Q-8 -10 -3 -10H5Q8.6 -10 8 -4Z', '#bd9160') + K(-7.6, -11, 3.2, '#bd9160') + P('M-10 -12.6L-10.6 -17L-7.8 -14ZM-6.6 -14L-4.6 -17.4L-4.6 -12.6Z', '#6b4a2f') + li('M8 -8L10.4 -9', '#6b4a2f', 1.6) + [[-3, -7], [1, -8], [4, -6], [-1, -5]].map(([x, y]) => K(x, y, .6, '#6b4a2f')).join('') + K(-8.6, -11.4, .5, D),
    fuchs: p => P('M-7 0L-6 -6H4L5 0H3L2.4 -3.4H-3.6L-5 0Z', '#c8602b') + P('M-6 -4L-11 -9L-10.6 -12.6L-8.6 -10.4L-6 -12L-5.6 -8.6L-3 -6Z', '#c8602b') + P('M4 -5Q12 -7 14 -1Q8 -1 4 -3Z', '#c8602b') + P('M11.6 -4Q14 -2.6 14 -1L10.6 -1.2Z', '#fff'), biber: p => P('M-8 0Q-9 -8 -1 -9Q7 -8 7 0Z', '#7a4f2f') + K(-6.4, -8, 3, '#7a4f2f') + `<ellipse cx="11" cy="-1.4" rx="5" ry="1.8" fill="#4b3a2b"/>` + K(-7.4, -8.6, .5, D) + V(-8.6, -6, 1.4, 1.4, '#fff') + li('M-16 0L-9 -3', '#a8743f', 1.6), eule: p => li('M-12 -4H12', '#6b4a2f', 1.8) + P('M-5 -4Q-7 -16 0 -17Q7 -16 5 -4Z', '#9a7450') + P('M-5 -15L-5.4 -19L-1.6 -16.6ZM5 -15L5.4 -19L1.6 -16.6Z', '#9a7450') + K(-2.2, -13, 2, '#fff') + K(2.2, -13, 2, '#fff') + K(-2, -13, .9, D) + K(2, -13, .9, D) + P('M-.8 -11.6H.8L0 -9.8Z', '#e9a93a') + li('M-2 -8Q0 -7 2 -8M-3 -6Q0 -5 3 -6', '#6b4a2f', .7),
    specht: p => V(-2, -30, 4.6, 31, '#8a6a48') + li('M-.6 -24V-18M1 -12V-6', '#6b4f34', .7) + P('M3 -22Q9 -22 8.6 -14L6 -6L4.6 -10L3 -12Z', D) + P('M4.6 -20Q7 -18 6 -13L4 -14Z', '#fff') + K(5.4, -23, 2.2, D) + P('M4 -25L8 -24.6L6.6 -22.6Z', '#d9482b') + li('M3.4 -23H.8', '#4a4a4a', 1), krug: p => P('M-6 0Q-9 -6 -5.4 -11L-4 -15H4L5.4 -11Q9 -6 6 0Z', '#8f9aa6') + li('M6 -12Q11 -10 7.4 -4', '#8f9aa6', 1.6) + li('M-6.4 -9Q0 -7 6.4 -9M-7 -4Q0 -2 7 -4', '#2f5277', 1) + K(0, -6, 1.6, '#2f5277') + V(-4.4, -16.4, 8.8, 1.6, '#7a8591') + P('M10 0V-6H16V0Z', '#8f9aa6') + li('M10 -3.6H16', '#2f5277', .9),
    lok: p => V(-10, -9, 15, 6, D) + V(4, -14, 8, 11, D) + V(3, -15.4, 10, 1.6, '#b2352b') + V(-8, -14, 2.8, 5, D) + K(-2, -9, 1.6, '#c9a42f') + fe([[6, 8, 3.6, 3]], '#ffe48a') + [-7, -1.4, 4.2, 9.4].map(x => K(x, -2, 2.2, '#b2352b')).join('') + li('M-7 -2H9.4', '#c9c2b4', .7) + P('M-12 -3L-14.6 0H-10V-3Z', '#b2352b') + K(-6, -18, 2.2, '#fff') + K(-2, -21.6, 3, '#fff') + K(4, -25, 3.6, '#fff') + V(14, -9, 13, 6.4, '#8c3a2b') + fe([[15.6, 5, 2.6, 2.6], [19.4, 5, 2.6, 2.6], [23.2, 5, 2.6, 2.6]], '#ffe48a') + K(17, -2, 1.6, D) + K(24, -2, 1.6, D),
    uhr: p => { const h = '#6b4327'; return P('M-6 -10V-20L-8.6 -20L0 -28L8.6 -20H6V-10Z', h) + li('M-8.6 -20L0 -28L8.6 -20', '#8a5a36', 1.6) + K(0, -15.6, 3.8, '#fbf3df') + li('M0 -15.6V-18.4M0 -15.6L2 -14.6', D, .8) + V(-1.6, -23.6, 3.2, 3.4, '#fbf3df') + K(0, -21.8, .9, '#c8452b') + li('M-3 -10V-2M3 -10V-4M0 -10V-6.6', '#8a7a5c', .6) + `<ellipse cx="-3" cy="-.4" rx="1.1" ry="2" fill="${h}"/><ellipse cx="3" cy="-2.4" rx="1.1" ry="2" fill="${h}"/>` + K(0, -5.6, 1.4, '#c9a42f') + P('M-6 -12Q-10 -13 -9 -17Q-7 -16 -6 -15ZM6 -12Q10 -13 9 -17Q7 -16 6 -15Z', '#3f6f4a'); },
    schwib: p => li('M-14 0Q-14 -17 0 -17T14 0', '#8a5a36', 1.8) + li('M-15.4 0H15.4', '#8a5a36', 1.8) + [-13, -9, -4.6, 0, 4.6, 9, 13].map((x, i) => { const y = -17 * Math.sqrt(Math.max(0, 1 - (x / 14.4) ** 2)) - 1; return V(x - .5, y - 2.4, 1, 2.6, '#fff') + `<ellipse cx="${x}" cy="${n1(y - 3.6)}" rx=".8" ry="1.3" fill="#ffcf1a"/>`; }).join('') + tanne(-7, -1, 7, '#3f6f4a') + tanne(7, -1, 7, '#3f6f4a') + K(0, -8.4, 1.4, '#8a5a36') + P('M-1.8 -7H1.8L2.4 -1H-2.4Z', '#8a5a36'),
    trauben: p => { let s = ''; [[0, -16, 5], [0, -12.6, 4], [0, -9.2, 3], [0, -5.8, 2], [0, -2.6, 1]].forEach(([, y, n]) => { for (let i = 0; i < n; i++) s += K((i - (n - 1) / 2) * 3.7, y, 2, i % 2 ? '#7a1f3a' : '#93304f'); }); return s + li('M0 -18V-23', '#6b4a2f', 1.1) + P('M0 -20Q7 -27 11 -20Q12 -15 7 -16Q3 -15 0 -20Z', '#6f8a3a') + P('M0 -20Q-6 -25 -9 -20Q-9 -16 -5 -17Z', '#83a04a'); }, apfel: p => K(-2.4, -6, 5, '#d9482b') + K(2.4, -6, 5, '#d9482b') + li('M0 -10Q0 -14 2 -15.6', '#6b4a2f', 1) + P('M1 -13Q6 -17 9 -13Q5 -10 1 -13Z', '#6f8a3a') + K(-4, -8, 1, '#fff', ' opacity=".6"') + K(13, -4.4, 4, '#e8a13a') + K(16, -4.4, 4, '#e8a13a'),
    kirsche: p => K(-5, -4, 4, '#b2243b') + K(5, -4.6, 4, '#b2243b') + li('M-5 -8Q-3 -15 2 -20M5 -8.4Q5 -14 2 -20', '#5f7a3a', 1) + P('M2 -20Q9 -25 13 -19Q7 -15 2 -20Z', '#6f8a3a') + K(-6.2, -5.4, .9, '#fff', ' opacity=".7"') + K(3.8, -6, .9, '#fff', ' opacity=".7"'), mandel: p => li('M0 0Q-1 -9 -7 -15M-1 -6Q5 -12 10 -14M-2.6 -10Q-1 -16 2 -20', '#5a4030', 1.5) + [[-7, -16], [-3, -13], [10, -15], [5, -12], [2, -21], [-10, -13], [7, -17], [-1, -17], [13, -13]].map(([x, y]) => [0, 72, 144, 216, 288].map(a => `<ellipse cx="${n1(x + Math.cos(a / 57.3) * 1.5)}" cy="${n1(y + Math.sin(a / 57.3) * 1.5)}" rx="1.3" ry="1.3" fill="#f3b7c6"/>`).join('') + K(x, y, .8, '#c94f76')).join(''),
    drachen: p => li('M0 0Q-6 -14 2 -26', '#fff', .6) + P('M2 -26L10 -33L14 -24L6 -20Z', p[4]) + li('M2 -26L14 -24M10 -33L6 -20', '#fff', .7) + li('M6 -20Q4 -15 8 -13T7 -7', p[4], .9), geige: p => `<g transform="rotate(28 0 -10)">${P('M-4.4 -3Q-6 -8 -2.6 -9.4Q-5 -12 -3.4 -15Q0 -17.4 3.4 -15Q5 -12 2.6 -9.4Q6 -8 4.4 -3Q0 0 -4.4 -3Z', '#a8532b')}${V(-.8, -27, 1.6, 17, '#3b2a1e')}${li('M-.4 -26V-4M.4 -26V-4', '#efe6d2', .3)}${K(0, -28, 1.4, '#3b2a1e')}</g>` + li('M8 0L15 -22', '#8a5a36', 1) + li('M9.2 0L16 -21', '#efe6d2', .5)
  };
  const IMWASSER = new Set(['segel', 'kutter', 'kanu', 'kahn', 'floss']), OBEN = new Set(['burg', 'ruine']);
  // ---------- Bild zusammensetzen: Feld x/y mit Breite b und Höhe h
  let lauf = 0; function bild(id, x, y, b, h, klein) {
    const R = L.find(q => q.id === id) || L[0], p = PAL[R.pal] || PAL.wald, s = h / 100, w = b / s, r = zufall(R.id), nr = 'rg' + (++lauf); let o = V(0, 0, w, 100, p[0]); const sx = w * (.14 + r() * .24), sy = 20 + r() * 12; o += K(sx, sy, 8.5, p[4] === '#1f4a6e' || p[4] === '#2f5d62' || p[4] === '#7a1f3a' ? '#f2b544' : p[4], ' opacity=".9"');
    if (!klein) for (const [a, c, g] of [[.5 + r() * .1, 14 + r() * 6, 1], [.8 + r() * .1, 22 + r() * 6, .7]]) o += `<g opacity=".85">${V(a * w, c, 20 * g, 3.2 * g, '#fff', 1.6)}${V(a * w + 5 * g, c - 2.6 * g, 11 * g, 3 * g, '#fff', 1.5)}</g>`;
    o += RELIEF[R.relief](w, p, r); if (WASSER[R.wasser]) o += WASSER[R.wasser](w, p, r, R.relief);
    o += GRUEN[R.gruen] ? GRUEN[R.gruen](w, p === PAL.meer || p === PAL.ostsee ? [p[0], p[1], '#6f9a5a', '#4b7a4a', p[4]] : p === PAL.see ? [p[0], p[1], '#6fa37f', '#2f6b52', p[4]] : p, r) : '';
    const steil = R.relief === 'klippe' || R.relief === 'kreide', by = steil ? (R.relief === 'kreide' ? 25 : 38) : OBEN.has(R.bau) && ['hoch', 'kegel', 'tafel', 'huegel', 'fels'].includes(R.relief) ? (R.relief === 'tafel' ? 38 : 66) : R.relief === 'duene' ? 84 : R.wasser === 'see' ? 79 : R.wasser === 'meer' && R.relief === 'flach' ? 90 : 88, bs = steil ? (R.relief === 'kreide' ? .52 : .72) : by < 50 ? .72 : by < 70 ? .9 : by === 79 ? .95 : 1.12; o += G(w * (steil ? .78 : w > 320 && by < 50 ? .72 : .56), by, bs * (w < 130 ? .92 : 1), BAU[R.bau](p));
    if (w > 320) for (const q of by < 50 ? [.9] : [.12, .88]) if (!steil) o += G(w * q - 20, by, bs, BAU[R.bau](p)); const ez = IMWASSER.has(R.extra), ey = steil ? 84 : ez ? (R.wasser === 'fluss' || R.wasser === 'kanal' ? 90 : R.relief === 'duene' ? 72 : R.wasser === 'meer' ? 79 : 86) : 95, ex = ez && (R.wasser === 'fluss' || R.wasser === 'kanal') ? .36 : ez ? .3 : .3; for (const q of w > 320 ? steil ? [.1, .24, .4] : ez && (R.wasser === 'fluss' || R.wasser === 'kanal') ? [.3, .42] : [.24, .42, .74] : [ex]) o += G(w * q, ey, ez ? 1.05 : 1.2, EXTRA[R.extra](p));
    return `<g><clipPath id="${nr}"><rect x="${n1(x)}" y="${n1(y)}" width="${n1(b)}" height="${n1(h)}"/></clipPath><g clip-path="url(#${nr})"><g transform="translate(${n1(x)} ${n1(y)}) scale(${s.toFixed(4)})">${o}</g></g></g>`; }
  const abstand = (a, b, c, d) => { const k = Math.PI / 180, x = Math.sin((c - a) * k / 2) ** 2 + Math.cos(a * k) * Math.cos(c * k) * Math.sin((d - b) * k / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
  // Regionen zu einem Punkt: nahe Regionen zuerst, große reichen weiter
  const vorschlag = (la, lo, n = 3) => L.map(q => [q, abstand(la, lo, q.la, q.lo) / q.r]).sort((a, b) => a[1] - b[1]).slice(0, n).filter((q, i) => i === 0 ? q[1] < 3 : q[1] < 2).map(q => q[0]);
  W.REGION = { L, LAND, PAL, bild, von: id => L.find(q => q.id === id), abstand, vorschlag, name: id => (L.find(q => q.id === id) || {}).name || '', farbe: id => (PAL[(L.find(q => q.id === id) || {}).pal] || PAL.wald)[6] };
})(typeof window !== 'undefined' ? window : globalThis);
