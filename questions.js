const subjects = ['Matematika','Bahasa Indonesia','IPAS','Pendidikan Pancasila'];
const levelFor = (grade, index) => index === 0 ? 'Mudah' : index === 1 ? (grade < 3 ? 'Mudah' : 'Sedang') : 'Sulit';
const mcq = (id, subject, grade, topic, prompt, options, answer, explanation, difficulty='Sedang') => ({id,subject,grade,topic,type:'mcq',prompt,options,answer,explanation,difficulty});
const tf = (id, subject, grade, topic, prompt, answer, explanation) => ({id,subject,grade,topic,type:'truefalse',prompt,options:['Benar','Salah'],answer:answer?0:1,explanation,difficulty:'Mudah'});
const matching = (id, subject, grade, topic, prompt, pairs, explanation) => ({id,subject,grade,topic,type:'matching',prompt,pairs,explanation,difficulty:'Sedang'});

const banks = {
  Matematika: {
    1:[
      ['Penjumlahan','Berapakah hasil 7 + 5?',['10','11','12','13'],2,'7 ditambah 5 sama dengan 12.'],
      ['Pengurangan','Ada 14 kelereng. Tiga kelereng diberikan kepada teman. Berapa sisanya?',['10','11','12','17'],1,'14 − 3 = 11.'],
      ['Soal cerita','Ari memiliki 6 balon. Ia mendapat 5 balon lagi, lalu memberikan 3 kepada temannya. Berapa balon Ari sekarang?',['7','8','9','14'],1,'6 + 5 − 3 = 8 balon.']
    ],
    2:[
      ['Nilai tempat','Pada bilangan 348, angka 4 menempati nilai ...',['Satuan','Puluhan','Ratusan','Ribuan'],1,'Angka 4 berada di posisi puluhan, bernilai 40.'],
      ['Perkalian','Ada 4 piring. Setiap piring berisi 3 kue. Jumlah kue adalah ...',['7','10','12','14'],2,'4 kelompok berisi 3 berarti 4 × 3 = 12.'],
      ['Soal cerita','Ada 3 nampan. Setiap nampan berisi 4 gelas. Dua gelas diambil. Berapa gelas yang tersisa?',['8','9','10','12'],2,'Jumlah awal 3 × 4 = 12 gelas. Setelah 2 diambil, 12 − 2 = 10 gelas.']
    ],
    3:[
      ['Perkalian','Hasil dari 7 × 8 adalah ...',['54','56','58','64'],1,'7 × 8 = 56.'],
      ['Pembagian','Sebanyak 36 jeruk dibagi rata kepada 4 anak. Setiap anak mendapat ...',['7','8','9','10'],2,'36 ÷ 4 = 9.'],
      ['Pecahan','Satu bagian dari empat bagian sama besar ditulis ...',['1/2','1/3','1/4','4/1'],2,'Satu dari empat bagian disebut seperempat atau 1/4.']
    ],
    4:[
      ['Faktor','Bilangan yang merupakan faktor dari 24 adalah ...',['5','7','8','10'],2,'24 dapat dibagi 8 tanpa sisa, jadi 8 adalah faktornya.'],
      ['Keliling','Sebuah persegi memiliki sisi 6 cm. Kelilingnya adalah ...',['12 cm','18 cm','24 cm','36 cm'],2,'Keliling persegi = 4 × sisi = 24 cm.'],
      ['Pecahan','Pecahan yang senilai dengan 1/2 adalah ...',['2/3','2/4','3/5','4/6'],1,'1/2 dikalikan 2/2 menjadi 2/4.']
    ],
    5:[
      ['Desimal','Bentuk desimal dari 3/4 adalah ...',['0,25','0,5','0,75','1,25'],2,'3 ÷ 4 = 0,75.'],
      ['Volume','Volume kubus dengan panjang rusuk 4 cm adalah ...',['16 cm³','32 cm³','48 cm³','64 cm³'],3,'Volume kubus = s × s × s = 4 × 4 × 4 = 64 cm³.'],
      ['Rata-rata','Nilai 70, 80, dan 90 memiliki rata-rata ...',['75','80','85','90'],1,'(70 + 80 + 90) ÷ 3 = 80.']
    ],
    6:[
      ['Persentase','25% dari 200 adalah ...',['25','40','50','75'],2,'25% = 1/4, sehingga 200 ÷ 4 = 50.'],
      ['Perbandingan','Perbandingan 6 : 9 jika disederhanakan menjadi ...',['1 : 2','2 : 3','3 : 4','3 : 2'],1,'Kedua bilangan dibagi 3 sehingga menjadi 2 : 3.'],
      ['Peluang','Dalam kantong ada 3 bola merah dan 1 bola biru. Warna yang lebih mungkin terambil adalah ...',['Merah','Biru','Keduanya sama','Tidak dapat ditentukan'],0,'Ada lebih banyak bola merah daripada bola biru.']
    ]
  },
  'Bahasa Indonesia': {
    1:[
      ['Huruf awal','Huruf pertama pada nama orang ditulis dengan huruf ...',['Kecil','Kapital','Miring','Tebal'],1,'Nama orang diawali huruf kapital.'],
      ['Kata benda','Kata yang menunjukkan nama hewan adalah ...',['Berlari','Kucing','Cantik','Cepat'],1,'Kucing adalah nama hewan.'],
      ['Kalimat sederhana','Kalimat yang tepat adalah ...',['Ibu memasak nasi.','Ibu nasi memasak.','Memasak ibu nasi.','Nasi ibu memasak.'],0,'Susunan kalimat sederhana yang tepat adalah subjek, predikat, lalu objek.']
    ],
    2:[
      ['Tanda baca','Tanda baca untuk mengakhiri kalimat tanya adalah ...',['Titik (.)','Koma (,)','Tanya (?)','Seru (!)'],2,'Kalimat tanya diakhiri tanda tanya.'],
      ['Sinonim','Persamaan kata “senang” adalah ...',['Sedih','Gembira','Marah','Takut'],1,'Senang dan gembira memiliki makna serupa.'],
      ['Kata kerja','Kata kerja dalam kalimat “Dina membaca buku” adalah ...',['Dina','Membaca','Buku','Kalimat'],1,'Membaca menyatakan kegiatan.']
    ],
    3:[
      ['Ide pokok','Ide pokok paragraf adalah ...',['Kalimat paling panjang','Gagasan utama paragraf','Kata yang sulit','Judul buku'],1,'Ide pokok berisi gagasan utama yang dibahas.'],
      ['Antonim','Lawan kata “rajin” adalah ...',['Tekun','Giat','Malas','Cermat'],2,'Malas merupakan lawan kata rajin.'],
      ['Kalimat ajakan','Kalimat ajakan yang tepat adalah ...',['Tutup pintu itu!','Ayo, kita menjaga kebersihan kelas.','Siapa namamu?','Saya sedang membaca.'],1,'Kata “ayo” menandai ajakan.']
    ],
    4:[
      ['Ringkasan','Ringkasan yang baik harus memuat ...',['Semua kalimat asli','Pokok informasi secara singkat','Pendapat baru','Cerita tambahan'],1,'Ringkasan mengambil inti informasi dengan bahasa singkat.'],
      ['Kata baku','Penulisan kata baku yang benar adalah ...',['Apotik','Apotek','Apotick','Apoték'],1,'Bentuk baku menurut kaidah bahasa Indonesia adalah apotek.'],
      ['Paragraf','Satu paragraf umumnya membahas ...',['Banyak topik tanpa hubungan','Satu gagasan utama','Hanya satu kata','Daftar angka'],1,'Paragraf dikembangkan dari satu gagasan utama.']
    ],
    5:[
      ['Kalimat efektif','Kalimat efektif adalah kalimat yang ...',['Bertele-tele','Jelas, hemat, dan tepat','Selalu panjang','Memakai banyak kata asing'],1,'Kalimat efektif menyampaikan maksud secara jelas dan hemat.'],
      ['Pantun','Pantun biasanya terdiri atas ...',['2 baris','3 baris','4 baris','6 baris'],2,'Pantun terdiri atas empat baris: sampiran dan isi.'],
      ['Fakta dan opini','Pernyataan “Indonesia memiliki banyak pulau” termasuk ...',['Fakta','Opini pribadi','Ajakan','Pertanyaan'],0,'Pernyataan tersebut dapat dibuktikan melalui data geografis.']
    ],
    6:[
      ['Teks eksplanasi','Teks eksplanasi bertujuan menjelaskan ...',['Cara membuat tokoh fiksi','Proses terjadinya suatu fenomena','Daftar belanja','Pendapat tanpa alasan'],1,'Teks eksplanasi menerangkan proses dan sebab-akibat fenomena.'],
      ['Simpulan','Simpulan yang baik dibuat berdasarkan ...',['Informasi penting dalam teks','Judul saja','Dugaan pembaca','Kalimat terakhir saja'],0,'Simpulan merangkum informasi penting dari keseluruhan teks.'],
      ['Kalimat persuasif','Kalimat persuasif bertujuan untuk ...',['Mengajak atau memengaruhi','Menyebutkan waktu','Mengurutkan angka','Menceritakan masa lalu'],0,'Kalimat persuasif berisi ajakan atau bujukan.']
    ]
  },
  IPAS: {
    1:[
      ['Pancaindra','Bagian tubuh untuk melihat adalah ...',['Telinga','Mata','Hidung','Kulit'],1,'Mata digunakan untuk melihat.'],
      ['Makhluk hidup','Yang termasuk makhluk hidup adalah ...',['Batu','Meja','Kucing','Pensil'],2,'Kucing tumbuh, bernapas, dan membutuhkan makanan.'],
      ['Kebutuhan tubuh','Agar tubuh sehat, kita perlu ...',['Tidak tidur','Makan bergizi dan bergerak','Tidak minum','Bermain sepanjang malam'],1,'Makanan bergizi dan aktivitas fisik membantu menjaga kesehatan.']
    ],
    2:[
      ['Bagian tumbuhan','Bagian tumbuhan yang menyerap air dari tanah adalah ...',['Daun','Bunga','Akar','Buah'],2,'Akar menyerap air dan mineral dari tanah.'],
      ['Wujud benda','Air yang dimasukkan ke freezer dapat berubah menjadi ...',['Uap','Es','Pasir','Minyak'],1,'Air membeku menjadi es saat suhunya cukup rendah.'],
      ['Cuaca','Alat yang digunakan untuk melindungi diri saat hujan adalah ...',['Kacamata','Payung','Kipas','Topi pesta'],1,'Payung membantu melindungi tubuh dari air hujan.']
    ],
    3:[
      ['Sumber energi','Sumber energi utama bagi Bumi adalah ...',['Bulan','Matahari','Bintang laut','Awan'],1,'Matahari memberikan cahaya dan panas bagi Bumi.'],
      ['Daur hidup','Urutan daur hidup kupu-kupu yang benar dimulai dari ...',['Telur','Kepompong','Kupu-kupu','Ulat'],0,'Kupu-kupu berkembang dari telur, ulat, kepompong, lalu dewasa.'],
      ['Gaya','Mendorong meja hingga bergeser merupakan contoh ...',['Gaya','Bunyi','Cahaya','Penguapan'],0,'Dorongan adalah salah satu bentuk gaya.']
    ],
    4:[
      ['Ekosistem','Hubungan antara makhluk hidup dan lingkungannya disebut ...',['Populasi','Ekosistem','Industri','Rotasi'],1,'Ekosistem mencakup makhluk hidup dan komponen tak hidup yang berinteraksi.'],
      ['Rantai makanan','Dalam rantai makanan rumput → belalang → katak, belalang berperan sebagai ...',['Produsen','Konsumen tingkat I','Pengurai','Konsumen puncak'],1,'Belalang memakan tumbuhan sehingga menjadi konsumen tingkat I.'],
      ['Perubahan energi','Pada lampu, energi listrik berubah terutama menjadi energi ...',['Cahaya','Gerak','Kimia','Bunyi saja'],0,'Lampu mengubah energi listrik menjadi cahaya dan sebagian panas.']
    ],
    5:[
      ['Organ pernapasan','Tempat pertukaran oksigen dan karbon dioksida di paru-paru adalah ...',['Alveolus','Kerongkongan','Lambung','Ginjal'],0,'Pertukaran gas berlangsung pada alveolus.'],
      ['Siklus air','Perubahan air menjadi uap karena panas Matahari disebut ...',['Kondensasi','Presipitasi','Evaporasi','Infiltrasi'],2,'Evaporasi adalah proses penguapan air.'],
      ['Magnet','Benda yang dapat ditarik magnet adalah ...',['Kertas','Kayu','Paku besi','Karet'],2,'Paku besi termasuk bahan feromagnetik.']
    ],
    6:[
      ['Tata surya','Planet yang dikenal memiliki cincin paling jelas adalah ...',['Merkurius','Saturnus','Bumi','Mars'],1,'Saturnus memiliki sistem cincin yang sangat jelas terlihat.'],
      ['Pubertas','Salah satu perubahan umum saat pubertas adalah ...',['Tidak bertambah tinggi','Perubahan suara dan pertumbuhan','Berhenti membutuhkan tidur','Tidak ada perubahan tubuh'],1,'Pubertas merupakan masa perubahan fisik dan emosional.'],
      ['Konduktor','Bahan yang mudah menghantarkan listrik disebut ...',['Isolator','Konduktor','Magnet permanen','Elastis'],1,'Konduktor, seperti tembaga, menghantarkan listrik dengan baik.']
    ]
  },
  'Pendidikan Pancasila': {
    1:[
      ['Sikap saling menghargai','Saat teman sedang berbicara, sikap kita sebaiknya ...',['Memotong pembicaraan','Mendengarkan','Menertawakan','Pergi'],1,'Mendengarkan menunjukkan sikap menghargai.'],
      ['Aturan','Contoh aturan di rumah adalah ...',['Merapikan mainan setelah digunakan','Mencoret dinding','Membuang sampah di lantai','Berteriak saat malam'],0,'Merapikan mainan membantu menjaga kerapian rumah.'],
      ['Gotong royong','Membersihkan kelas bersama merupakan contoh ...',['Persaingan','Gotong royong','Ejekan','Pertengkaran'],1,'Gotong royong dilakukan bersama untuk tujuan baik.']
    ],
    2:[
      ['Simbol Pancasila','Simbol sila pertama Pancasila adalah ...',['Rantai','Bintang','Pohon beringin','Kepala banteng'],1,'Sila pertama dilambangkan dengan bintang.'],
      ['Hak anak','Mendapat kasih sayang dan perlindungan merupakan ...',['Hak anak','Hukuman','Larangan','Kewajiban petugas'],0,'Anak berhak memperoleh kasih sayang dan perlindungan.'],
      ['Keberagaman','Ketika teman memiliki kebiasaan berbeda, kita harus ...',['Mengejek','Menghormati','Menjauhi','Memaksa berubah'],1,'Perbedaan perlu dihormati.']
    ],
    3:[
      ['Musyawarah','Tujuan musyawarah adalah ...',['Mencari keputusan bersama','Mencari pemenang','Memaksakan pendapat','Membuat keributan'],0,'Musyawarah membantu kelompok mencapai kesepakatan.'],
      ['Kewajiban','Menjaga kebersihan kelas adalah ...',['Hak saja','Kewajiban bersama','Hadiah','Pilihan orang lain'],1,'Semua warga kelas ikut bertanggung jawab menjaga kebersihan.'],
      ['Persatuan','Contoh menjaga persatuan di sekolah adalah ...',['Memilih teman berdasarkan asal','Bermain dengan semua teman','Mengejek bahasa daerah','Menolak kerja kelompok'],1,'Berteman tanpa membeda-bedakan memperkuat persatuan.']
    ],
    4:[
      ['Sila ketiga','Bunyi sila ketiga Pancasila adalah ...',['Ketuhanan Yang Maha Esa','Kemanusiaan yang adil dan beradab','Persatuan Indonesia','Keadilan sosial bagi seluruh rakyat Indonesia'],2,'Sila ketiga berbunyi Persatuan Indonesia.'],
      ['Norma','Norma adalah ...',['Aturan atau pedoman perilaku','Nama permainan','Alat olahraga','Jenis makanan'],0,'Norma menjadi pedoman agar kehidupan tertib.'],
      ['Menghargai pendapat','Dalam diskusi, pendapat yang berbeda sebaiknya ...',['Ditolak tanpa alasan','Didengarkan dan dipertimbangkan','Ditertawakan','Dilarang disampaikan'],1,'Setiap pendapat perlu didengarkan dengan santun.']
    ],
    5:[
      ['Hak dan kewajiban','Contoh keseimbangan hak dan kewajiban di sekolah adalah ...',['Menuntut nilai tanpa belajar','Belajar dengan tekun dan memperoleh pengajaran','Melanggar aturan','Mengganggu kelas'],1,'Siswa berkewajiban belajar dan berhak mendapatkan pengajaran.'],
      ['Keberagaman budaya','Sikap tepat terhadap budaya daerah lain adalah ...',['Merendahkan','Menghargai dan mempelajarinya','Melarangnya','Menganggap selalu salah'],1,'Keberagaman budaya merupakan kekayaan bangsa.'],
      ['Keputusan bersama','Hasil musyawarah sebaiknya dilaksanakan dengan ...',['Tanggung jawab','Terpaksa sambil mengganggu','Mengabaikan','Menyalahkan peserta lain'],0,'Kesepakatan bersama perlu dijalankan dengan tanggung jawab.']
    ],
    6:[
      ['Pancasila','Pancasila berkedudukan sebagai ...',['Dasar negara Indonesia','Nama ibu kota','Lagu daerah','Mata uang'],0,'Pancasila merupakan dasar negara Republik Indonesia.'],
      ['UUD 1945','Konstitusi tertulis negara Indonesia adalah ...',['UUD Negara Republik Indonesia Tahun 1945','Peraturan kelas','Tata tertib rumah','Jadwal sekolah'],0,'UUD NRI Tahun 1945 merupakan konstitusi tertulis Indonesia.'],
      ['Tanggung jawab warga','Menjaga fasilitas umum merupakan bentuk ...',['Tanggung jawab warga','Hak untuk merusak','Kegiatan pribadi saja','Larangan berpendapat'],0,'Fasilitas umum digunakan bersama sehingga perlu dijaga.']
    ]
  }
};

const extra = {
  Matematika: {
    1:{tf:['Bilangan 9 lebih kecil daripada bilangan 6.',false,'9 lebih besar daripada 6.'],pairs:[['Segitiga','3 sisi'],['Persegi','4 sisi sama panjang'],['Lingkaran','Tidak memiliki sudut']]},
    2:{tf:['Satu meter sama dengan 100 sentimeter.',true,'1 meter = 100 sentimeter.'],pairs:[['245','Dua ratus empat puluh lima'],['6 × 2','12'],['1 jam','60 menit']]},
    3:{tf:['Hasil 5 × 6 sama dengan 30.',true,'5 × 6 = 30.'],pairs:[['1/2','Setengah'],['1/4','Seperempat'],['Keliling persegi','4 × sisi']]},
    4:{tf:['Kelipatan 5 selalu berakhiran 0 atau 5.',true,'Kelipatan 5 memiliki angka satuan 0 atau 5.'],pairs:[['12','Faktor dari 36'],['3/4','Tiga per empat'],['Luas persegi','Sisi × sisi']]},
    5:{tf:['0,5 sama nilainya dengan 1/2.',true,'0,5 = 5/10 = 1/2.'],pairs:[['1 liter','1.000 mililiter'],['Rata-rata','Jumlah data ÷ banyak data'],['Kubus','6 sisi berbentuk persegi']]},
    6:{tf:['50% sama dengan setengah.',true,'50/100 = 1/2.'],pairs:[['25%','1/4'],['Rasio 2 : 3','Perbandingan dua besaran'],['Median','Nilai tengah data terurut']]}
  },
  'Bahasa Indonesia': {
    1:{tf:['Kalimat selalu diawali huruf kecil.',false,'Kalimat diawali huruf kapital.'],pairs:[['Buku','Benda'],['Makan','Kegiatan'],['Indah','Sifat']]},
    2:{tf:['Tanda titik digunakan untuk mengakhiri kalimat berita.',true,'Kalimat berita umumnya diakhiri tanda titik.'],pairs:[['Gembira','Senang'],['Tinggi','Rendah'],['Membaca','Kata kerja']]},
    3:{tf:['Antonim adalah kata yang memiliki makna sama.',false,'Antonim adalah kata yang berlawanan makna.'],pairs:[['Pagi','Lawan malam'],['Besar','Lawan kecil'],['Gagasan utama','Ide pokok']]},
    4:{tf:['Ringkasan sebaiknya memuat informasi utama.',true,'Ringkasan menyajikan inti teks secara singkat.'],pairs:[['Apotek','Bentuk baku'],['Paragraf','Kumpulan kalimat terkait'],['Sinonim','Persamaan kata']]},
    5:{tf:['Opini selalu dapat dibuktikan dengan data objektif.',false,'Opini merupakan pendapat atau penilaian.'],pairs:[['Pantun','Empat baris'],['Fakta','Dapat dibuktikan'],['Persuasi','Ajakan atau bujukan']]},
    6:{tf:['Teks eksplanasi membahas proses suatu fenomena.',true,'Teks eksplanasi menjelaskan bagaimana dan mengapa fenomena terjadi.'],pairs:[['Simpulan','Inti pembahasan'],['Persuasif','Bersifat mengajak'],['Kronologis','Urutan waktu']]}
  },
  IPAS: {
    1:{tf:['Manusia bernapas menggunakan paru-paru.',true,'Paru-paru merupakan organ pernapasan manusia.'],pairs:[['Mata','Melihat'],['Telinga','Mendengar'],['Hidung','Mencium bau']]},
    2:{tf:['Akar membantu tumbuhan menyerap air.',true,'Akar menyerap air dan mineral dari tanah.'],pairs:[['Akar','Menyerap air'],['Daun','Tempat fotosintesis'],['Bunga','Alat perkembangbiakan']]},
    3:{tf:['Matahari merupakan sumber energi alami.',true,'Matahari menyediakan cahaya dan panas.'],pairs:[['Mendorong','Gaya dorong'],['Menarik','Gaya tarik'],['Es mencair','Perubahan wujud']]},
    4:{tf:['Tumbuhan hijau dapat berperan sebagai produsen.',true,'Tumbuhan membuat makanan sendiri melalui fotosintesis.'],pairs:[['Rumput','Produsen'],['Belalang','Konsumen I'],['Jamur','Pengurai']]},
    5:{tf:['Evaporasi adalah proses uap air menjadi titik air.',false,'Evaporasi adalah penguapan; kondensasi adalah pembentukan titik air.'],pairs:[['Alveolus','Pertukaran gas'],['Magnet','Menarik bahan tertentu'],['Kondensasi','Pengembunan']]},
    6:{tf:['Saturnus adalah planet bercincin yang paling dikenal.',true,'Cincin Saturnus tampak sangat jelas.'],pairs:[['Konduktor','Menghantarkan listrik'],['Isolator','Menghambat aliran listrik'],['Rotasi Bumi','Pergantian siang dan malam']]}
  },
  'Pendidikan Pancasila': {
    1:{tf:['Mengucapkan terima kasih merupakan sikap baik.',true,'Ucapan terima kasih menunjukkan rasa menghargai.'],pairs:[['Berbagi','Peduli'],['Mendengarkan','Menghargai'],['Merapikan','Tanggung jawab']]},
    2:{tf:['Lambang sila pertama adalah pohon beringin.',false,'Sila pertama dilambangkan dengan bintang.'],pairs:[['Bintang','Sila 1'],['Rantai','Sila 2'],['Pohon beringin','Sila 3']]},
    3:{tf:['Keputusan musyawarah perlu dihormati.',true,'Kesepakatan bersama sebaiknya dilaksanakan dengan tanggung jawab.'],pairs:[['Hak','Sesuatu yang diterima'],['Kewajiban','Sesuatu yang harus dilakukan'],['Toleransi','Menghargai perbedaan']]},
    4:{tf:['Norma membantu menciptakan kehidupan tertib.',true,'Norma menjadi pedoman perilaku dalam masyarakat.'],pairs:[['Sila 1','Ketuhanan'],['Sila 2','Kemanusiaan'],['Sila 3','Persatuan']]},
    5:{tf:['Gotong royong hanya boleh dilakukan oleh satu orang.',false,'Gotong royong adalah kerja bersama.'],pairs:[['Keberagaman','Perbedaan yang ada'],['Musyawarah','Membahas bersama'],['Tanggung jawab','Melaksanakan tugas']]},
    6:{tf:['Pancasila menjadi dasar negara Indonesia.',true,'Pancasila merupakan dasar negara Indonesia.'],pairs:[['Konstitusi','Hukum dasar negara'],['Persatuan','Menjaga keutuhan'],['Hak','Sesuatu yang patut diterima']]}
  }
};

const questions=[];
for (const subject of subjects) {
  for (let grade=1; grade<=6; grade++) {
    const entries=banks[subject][grade];
    entries.forEach((e,i)=>questions.push(mcq(`${subject.slice(0,2).toLowerCase()}-${grade}-${i+1}`,subject,grade,e[0],e[1],e[2],e[3],e[4],levelFor(grade,i))));
    const x=extra[subject][grade];
    questions.push(tf(`${subject.slice(0,2).toLowerCase()}-${grade}-4`,subject,grade,x.tf[0].split(' ')[0],x.tf[0],x.tf[1],x.tf[2]));
    questions.push(matching(`${subject.slice(0,2).toLowerCase()}-${grade}-5`,subject,grade,'Konsep dan istilah',`Pasangkan istilah berikut dengan keterangan yang tepat untuk ${subject} kelas ${grade}.`,x.pairs.map(([left,right])=>({left,right})),`Setiap pasangan menghubungkan konsep dengan arti atau cirinya yang tepat.`));
  }
}

export { questions, subjects };
export function getQuestionBank({grade,subject,topic,difficulty,type}={}) {
  return questions.filter(q => (!grade || q.grade===Number(grade)) && (!subject || q.subject===subject) && (!topic || q.topic===topic) && (!difficulty || difficulty==='Semua' || q.difficulty===difficulty) && (!type || type==='Semua' || q.type===type));
}
