import { subjects } from './questions.js';
const subjectInfo={
  Matematika:{icon:'🔢',color:'purple',topics:['Bilangan dan operasi hitung','Bentuk geometri','Pecahan dan pengukuran','Data dan pemecahan masalah','Pola serta perbandingan','Penerapan matematika'],points:['Pahami informasi yang diketahui dan ditanyakan.','Pilih operasi atau strategi yang sesuai.','Periksa kembali satuan dan hasil perhitungan.'],examples:['Tuliskan langkah penyelesaian secara berurutan.','Gunakan gambar atau benda di sekitar untuk membantu memahami konsep.'],summary:'Matematika membantu kita mengenali pola, menghitung, mengukur, dan menyelesaikan masalah sehari-hari.'},
  'Bahasa Indonesia':{icon:'📚',color:'orange',topics:['Mengenal huruf dan kalimat','Kosakata dan tanda baca','Ide pokok dan informasi','Paragraf dan ringkasan','Teks sastra dan informasi','Menganalisis berbagai jenis teks'],points:['Baca teks dengan teliti.','Temukan kata kunci dan informasi penting.','Gunakan ejaan serta tanda baca dengan tepat.'],examples:['Buat satu kalimat dari kosakata baru.','Tentukan gagasan utama dari sebuah paragraf pendek.'],summary:'Bahasa Indonesia digunakan untuk menyimak, berbicara, membaca, dan menulis secara jelas serta santun.'},
  IPAS:{icon:'🌱',color:'teal',topics:['Tubuh dan lingkungan sekitar','Makhluk hidup dan benda','Energi dan perubahan','Ekosistem dan lingkungan','Tubuh manusia dan alam','Bumi, tata surya, dan teknologi'],points:['Amati gejala atau objek secara teliti.','Bedakan fakta hasil pengamatan dan dugaan.','Hubungkan sebab dengan akibat.'],examples:['Catat perubahan yang terjadi pada tanaman.','Kelompokkan benda berdasarkan sifatnya.'],summary:'IPAS mengajak kita memahami alam, tubuh, makhluk hidup, lingkungan, dan kehidupan sosial melalui pengamatan.'},
  'Pendidikan Pancasila':{icon:'🇮🇩',color:'blue',topics:['Aturan dan kebiasaan baik','Pancasila dan keberagaman','Hak, kewajiban, dan musyawarah','Norma dan persatuan','Identitas dan tanggung jawab','Pancasila dan kehidupan bernegara'],points:['Hormati hak orang lain.','Laksanakan kewajiban dengan tanggung jawab.','Utamakan musyawarah dan persatuan.'],examples:['Dengarkan pendapat teman saat berdiskusi.','Ikut menjaga kebersihan lingkungan bersama.'],summary:'Pendidikan Pancasila membimbing kita menjadi warga yang bertanggung jawab, menghargai perbedaan, dan menjaga persatuan.'}
};
const gradeDescriptions={1:'Mengenal konsep melalui benda nyata, gambar, dan kegiatan sederhana.',2:'Memahami konsep dasar dan menerapkannya dalam kegiatan sehari-hari.',3:'Menghubungkan beberapa konsep serta mulai menjelaskan alasan.',4:'Mengembangkan pemahaman, membandingkan informasi, dan memecahkan masalah.',5:'Menerapkan konsep pada situasi yang lebih beragam dan menyusun penjelasan.',6:'Menggabungkan berbagai konsep, menalar, serta mempersiapkan pembelajaran jenjang berikutnya.'};
export const materials=[];
for(let grade=1;grade<=6;grade++) for(const subject of subjects){
  const info=subjectInfo[subject];const topic=info.topics[grade-1];
  materials.push({id:`mat-${grade}-${subjects.indexOf(subject)+1}`,grade,subject,title:`${topic} — Kelas ${grade}`,topic,level:grade<=2?'Mudah':grade<=4?'Sedang':'Menengah',intro:`Pada kelas ${grade}, kita mempelajari ${topic.toLowerCase()} melalui penjelasan, pengamatan, dan latihan. ${gradeDescriptions[grade]}`,points:[...info.points,`Sesuaikan cara belajar dengan contoh yang dekat dengan kehidupan siswa kelas ${grade}.`],examples:info.examples,summary:info.summary,activity:`Amati satu contoh dari topik “${topic}” di rumah atau sekolah, lalu ceritakan hal yang kamu pelajari.`,icon:info.icon});
}
export function getMaterial(grade,subject){return materials.find(m=>m.grade===Number(grade)&&m.subject===subject)}
export function getSubjectInfo(subject){return subjectInfo[subject]}
export function makeFlashcards(grade,subject){const m=getMaterial(grade,subject);return [
  {front:`Apa topik utama kelas ${grade} ${subject}?`,back:m.topic},
  {front:'Apa langkah awal saat mempelajari materi?',back:m.points[0]},
  {front:'Apa hal penting yang perlu diingat?',back:m.points[1]},
  {front:'Bagaimana cara menerapkan materi?',back:m.examples[0]},
  {front:'Apa ringkasan pembelajaran ini?',back:m.summary}
]}
