const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./PanelPesertaProposals-DovkDMnA.js","./runtime-core.esm-bundler-BRUn6hhV.js","./bootstrap-CoigihtN.js","./PanelPesertaProfile-Cv5WJ3eu.js","./PanelPesertaPresentasi-BNC4fr0g.js","./PanelPesertaSertifikat-ConVA1iQ.js","./PanelPesertaNotifications-BoHAvzCH.js","./PanelPesertaMonitoring-DwpvtzWk.js","./PanelJuriStats-C7j5hodB.js","./PanelJuriPenilaian-RcliV7pj.js","./PanelJuriJadwal-B8Zfzemk.js","./PanelAdminStats-DbMnU-tB.js","./PanelAdminBidang-CSap6Ijj.js","./PanelAdminProposals-NuXttKwR.js","./PanelAdminPenilaian-C787zmJ9.js","./PanelAdminKriteria-CkpCMVtY.js","./_plugin-vue_export-helper-BDNMzG2s.js","./PanelAdminKriteria-BQvX5nGB.css","./PanelAdminPresentasi-BHvtisys.js","./PanelAdminSertifikat-B0bGUY1P.js","./PanelAdminJadwal-CSLHNoOP.js","./PanelAdminTimeline-e5850ZVH.js","./PanelAdminUsers-COD9bl5D.js","./PanelAdminPolling-5lTszvuF.js","./PanelAdminApi-QXEFvdMr.js","./PanelAdminMonitoring-CxzX6cZz.js","./ai-analysis-CRIpWk9Y.js","./ui-B8gJyAOd.js","./firebase-DnjaEvUm.js","./vendor-loader-Bn2FMEYO.js","./rolldown-runtime-DK3Fl9T5.js","./countdown-Dr2yC4Vm.js","./presentations-certificates-TuWXnPAz.js"])))=>i.map(i=>d[i]);
import{t as e}from"./rolldown-runtime-DK3Fl9T5.js";import{$ as t,A as n,B as r,C as i,D as a,E as o,F as s,G as c,H as l,I as u,K as d,L as f,M as p,N as m,P as h,S as g,U as _,W as v,Y as y,Z as b,_ as x,a as S,at as C,c as w,i as T,it as E,k as D,l as O,m as k,n as A,nt as j,p as M,q as ee,r as N,rt as te,s as P,t as F,v as ne,x as re,y as ie}from"./ui-B8gJyAOd.js";import{_ as ae,c as oe,h as se,i as ce,l as le,o as ue,s as de,u as fe,x as I}from"./bootstrap-CoigihtN.js";import{h as pe}from"./runtime-core.esm-bundler-BRUn6hhV.js";import{a as me,c as he,i as ge,n as _e,o as ve,r as ye,s as be,t as xe}from"./auth-CseaQ2b2.js";import{checkEvaluationActive as Se,checkRegistrationActive as Ce,initCountdown as we,loadScheduleConfig as Te,n as R,t as Ee}from"./countdown-Dr2yC4Vm.js";import{editProposalDraft as De,startProposalWizard as Oe}from"./wizard-DEiOY8Vk.js";import{t as ke}from"./vendor-loader-Bn2FMEYO.js";var Ae=[{id:`orisinalitas`,name:`Orisinalitas dan Kepioniran`,description:`Kebaruan dan keunikan gagasan inovasi.`,weight:25,aiKey:`orisinalitas`},{id:`penerapan`,name:`Penerapan`,description:`Kesiapan teknis dan kelayakan implementasi.`,weight:25,aiKey:`implementasi`},{id:`manfaat`,name:`Manfaat`,description:`Dampak positif bagi masyarakat, ekonomi, atau lingkungan.`,weight:25,aiKey:`manfaat`},{id:`keberlangsungan`,name:`Keberlangsungan dan Komersialisasi`,description:`Potensi keberlanjutan dan pengembangan inovasi.`,weight:25,aiKey:`keberlanjutan`}];async function je(){let e=await s(`evaluationCriteria`),t=Array.isArray(e?.criteria)&&e.criteria.length?e.criteria:Ae;return{useWeights:e?.useWeights!==!1,criteria:t}}async function Me(e){let t=(e.criteria||[]).map(e=>({id:String(e.id||``).trim(),name:String(e.name||``).trim(),description:String(e.description||``).trim(),weight:Number(e.weight)||0,aiKey:String(e.aiKey||e.id||``).trim()}));return j(`evaluationCriteria`,{useWeights:!!e.useWeights,criteria:t})}function Ne(e,t){let n=t?.criteria||Ae;if(!n.length)return 0;let r=n.reduce((e,t)=>e+(Number(t.weight)||0),0);return n.reduce((n,i)=>{let a=Number(e?.[i.id])||0;return n+(t?.useWeights===!1?a:r?a*(Number(i.weight)||0)/r:0)},0)}var Pe={"panel-peserta-proposals":()=>I(()=>import(`./PanelPesertaProposals-DovkDMnA.js`),__vite__mapDeps([0,1,2]),import.meta.url),"panel-peserta-profile":()=>I(()=>import(`./PanelPesertaProfile-Cv5WJ3eu.js`),__vite__mapDeps([3,1,2]),import.meta.url),"panel-peserta-presentasi":()=>I(()=>import(`./PanelPesertaPresentasi-BNC4fr0g.js`),__vite__mapDeps([4,1,2]),import.meta.url),"panel-peserta-sertifikat":()=>I(()=>import(`./PanelPesertaSertifikat-ConVA1iQ.js`),__vite__mapDeps([5,1,2]),import.meta.url),"panel-peserta-notifications":()=>I(()=>import(`./PanelPesertaNotifications-BoHAvzCH.js`),__vite__mapDeps([6,1,2]),import.meta.url),"panel-peserta-monitoring":()=>I(()=>import(`./PanelPesertaMonitoring-DwpvtzWk.js`),__vite__mapDeps([7,1,2]),import.meta.url),"panel-juri-stats":()=>I(()=>import(`./PanelJuriStats-C7j5hodB.js`),__vite__mapDeps([8,1,2]),import.meta.url),"panel-juri-penilaian":()=>I(()=>import(`./PanelJuriPenilaian-RcliV7pj.js`),__vite__mapDeps([9,1,2]),import.meta.url),"panel-juri-jadwal":()=>I(()=>import(`./PanelJuriJadwal-B8Zfzemk.js`),__vite__mapDeps([10,1,2]),import.meta.url),"panel-admin-stats":()=>I(()=>import(`./PanelAdminStats-DbMnU-tB.js`),__vite__mapDeps([11,1,2]),import.meta.url),"panel-admin-bidang":()=>I(()=>import(`./PanelAdminBidang-CSap6Ijj.js`),__vite__mapDeps([12,1,2]),import.meta.url),"panel-admin-proposals":()=>I(()=>import(`./PanelAdminProposals-NuXttKwR.js`),__vite__mapDeps([13,1,2]),import.meta.url),"panel-admin-penilaian":()=>I(()=>import(`./PanelAdminPenilaian-C787zmJ9.js`),__vite__mapDeps([14,1,2]),import.meta.url),"panel-admin-kriteria":()=>I(()=>import(`./PanelAdminKriteria-CkpCMVtY.js`),__vite__mapDeps([15,1,2,16,17]),import.meta.url),"panel-admin-presentasi":()=>I(()=>import(`./PanelAdminPresentasi-BHvtisys.js`),__vite__mapDeps([18,1,2]),import.meta.url),"panel-admin-sertifikat":()=>I(()=>import(`./PanelAdminSertifikat-B0bGUY1P.js`),__vite__mapDeps([19,1,2]),import.meta.url),"panel-admin-jadwal":()=>I(()=>import(`./PanelAdminJadwal-CSLHNoOP.js`),__vite__mapDeps([20,1,2]),import.meta.url),"panel-admin-timeline":()=>I(()=>import(`./PanelAdminTimeline-e5850ZVH.js`),__vite__mapDeps([21,1,2]),import.meta.url),"panel-admin-users":()=>I(()=>import(`./PanelAdminUsers-COD9bl5D.js`),__vite__mapDeps([22,1,2]),import.meta.url),"panel-admin-polling":()=>I(()=>import(`./PanelAdminPolling-5lTszvuF.js`),__vite__mapDeps([23,1,2]),import.meta.url),"panel-admin-api":()=>I(()=>import(`./PanelAdminApi-QXEFvdMr.js`),__vite__mapDeps([24,1,2]),import.meta.url),"panel-admin-monitoring":()=>I(()=>import(`./PanelAdminMonitoring-CxzX6cZz.js`),__vite__mapDeps([25,1,2]),import.meta.url)},Fe=new Map,Ie=0;async function Le(e){let t=++Ie,n=Pe[e];if(!n)throw Error(`Panel tidak dikenal: ${e}`);let r=Fe.get(e);r||(r=(await n()).default,Fe.set(e,r)),t===Ie&&(ce.value=r,await pe())}async function Re(){try{let e=await i();ue.value={status:`ready`,items:e||[]}}catch(e){console.warn(`Gagal memuat kategori bidang untuk landing page:`,e),ue.value={status:`error`,items:[]}}}async function ze(){try{let[e,t]=await Promise.all([u(),s(`schedule`).catch(()=>null)]);if(!e?.length){ae.value={status:`ready`,items:[],activeIndex:0};return}let n=new Date,r=t&&t.entry_start?new Date(t.entry_start):new Date(`2027-06-01T00:00:00+07:00`),i=t&&t.entry_end?new Date(t.entry_end):new Date(`2027-08-31T23:59:59+07:00`),a=t&&t.eval_start?new Date(t.eval_start):new Date(`2027-09-01T00:00:00+07:00`),o=t&&t.eval_end?new Date(t.eval_end):new Date(`2027-10-15T23:59:59+07:00`),c=0;n>=a&&n<=o?(c=e.findIndex(e=>e.judul.toLowerCase().includes(`nilai`)||e.judul.toLowerCase().includes(`evaluasi`)),c===-1&&(c=1)):n>o?(c=e.findIndex(e=>e.judul.toLowerCase().includes(`sidang`)||e.judul.toLowerCase().includes(`presentasi`)||e.judul.toLowerCase().includes(`pemenang`)),c===-1&&(c=Math.min(2,e.length-1))):n>=r&&n<=i&&(c=e.findIndex(e=>e.judul.toLowerCase().includes(`daftar`)||e.judul.toLowerCase().includes(`unggah`)),c===-1&&(c=0)),ae.value={status:`ready`,items:e,activeIndex:c}}catch(e){console.warn(`Gagal memuat timeline untuk landing page:`,e),ae.value={status:`error`,items:[],activeIndex:0}}}var z,Be,B,V,Ve,He=new WeakSet;function Ue(){z=document.getElementById(`modal-proposal-detail`),Be=document.getElementById(`btn-close-detail`),B=document.getElementById(`btn-detail-edit`),V=document.getElementById(`btn-detail-delete`),Ve=document.getElementById(`btn-print-detail`)}function We(e,t){window.L?document.getElementById(`detail-map`)&&setTimeout(()=>{R.detailMap?(R.detailMap.invalidateSize(),R.detailMap.setView([e,t],14),R.detailMarker.setLatLng([e,t])):(R.detailMap=L.map(`detail-map`).setView([e,t],14),L.tileLayer(`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`,{attribution:`&copy; OpenStreetMap contributors`}).addTo(R.detailMap),R.detailMarker=L.marker([e,t]).addTo(R.detailMap))},300):ke().then(()=>We(e,t)).catch(console.error)}var Ge=null;async function Ke(e){Ye();try{let t=typeof e==`object`&&e?e:null,n=t?t.id:e;if(!t&&n&&R.activeDetailProposal&&R.activeDetailProposal.id===n&&(t=R.activeDetailProposal),!t&&n){P(`Memuat detail proposal...`);try{t=await p(n)}catch(e){console.error(`Gagal mengambil proposal:`,e)}finally{N()}}if(!t){O(`Data proposal tidak ditemukan.`,`error`);return}R.activeDetailProposal=t;let r=document.getElementById(`tab-det-overview`);r&&r.click();let i=(e,t)=>{let n=document.getElementById(e);n&&(n.textContent=t??`-`)};i(`detail-uuid`,t.id),i(`detail-title`,t.title),i(`detail-description`,t.description),i(`detail-category`,t.bidang||t.category),i(`detail-tahun`,t.tahun||2027),i(`detail-jenis`,t.jenisInovasi||`Digital`),i(`detail-tahap`,t.tahapInovasi||`Uji Coba`),i(`detail-fullname`,t.fullName),i(`detail-email`,t.authorEmail),i(`detail-phone`,t.phone),i(`detail-kategori-pengusul`,t.kategoriPengusul||`Pelajar`);let a=document.getElementById(`detail-team-members-container`),o=document.getElementById(`detail-team-members`);a&&o&&(t.statusTim===`Kelompok`&&t.anggota&&t.anggota.length>0?(a.classList.remove(`hidden`),o.innerHTML=t.anggota.map(e=>`
          <li class="flex items-center gap-1.5 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 truncate">
            <i data-lucide="user" class="w-3.5 h-3.5 text-indigo-400"></i>
            <span class="truncate">${e}</span>
          </li>
        `).join(``)):(a.classList.add(`hidden`),o.innerHTML=``));let s=document.getElementById(`detail-lat-txt`),c=document.getElementById(`detail-lng-txt`);s&&c&&(t.latitude&&t.longitude?(s.textContent=t.latitude.toFixed(6),c.textContent=t.longitude.toFixed(6),We(t.latitude,t.longitude)):(s.textContent=`-`,c.textContent=`-`));let l=document.getElementById(`detail-team-photo`);l&&(l.src=t.teamPhotoUrl?t.teamPhotoUrl:`https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=256`,l.classList.remove(`hidden`));let u=document.getElementById(`detail-download-identity`),d=document.getElementById(`detail-download-originality`),f=document.getElementById(`detail-download-approval`);u&&(u.href=t.identityDocUrl||`#`),d&&(d.href=t.originalityDocUrl||`#`),f&&(f.href=t.approvalDocUrl||`#`);let h=document.getElementById(`detail-status`);h&&(h.textContent=t.status,h.className=`px-2.5 py-1 rounded-full text-xs font-mono font-bold `,t.status===`Draft`&&(h.className+=`bg-amber-500/10 text-amber-400 border border-amber-500/20`),t.status===`Perlu Revisi`&&(h.className+=`bg-amber-500/20 text-amber-300 border border-amber-500/40 animate-pulse`),t.status===`Submitted`&&(h.className+=`bg-indigo-500/10 text-indigo-400 border border-indigo-500/20`),t.status===`Under Review`&&(h.className+=`bg-cyan-500/10 text-cyan-400 border border-cyan-500/20`),(t.status===`Approved`||t.status===`Accepted`)&&(h.className+=`bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`),t.status===`Rejected`&&(h.className+=`bg-red-500/10 text-red-400 border border-red-500/20`));let g=document.getElementById(`detail-revision-alert`),_=document.getElementById(`detail-revision-content`),v=document.getElementById(`detail-revision-deadline`),y=document.getElementById(`btn-detail-fix-proposal`);if(g){if(t.status===`Perlu Revisi`&&t.revisionNotes){let e=t.revisionNotes;g.classList.remove(`hidden`),v&&(v.textContent=e.deadline?new Date(e.deadline).toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`}):`Tidak ditentukan`);let n=`
          <div class="mb-2">
            <span class="text-amber-400 font-bold block mb-1">Catatan Umum:</span>
            <p class="text-slate-200 leading-relaxed bg-white/5 p-2.5 rounded-lg">${e.catatanUmum||`-`}</p>
          </div>
        `;if(e.catatanDokumen&&(n+=`
            <div class="mt-2">
              <span class="text-cyan-400 font-bold block mb-0.5">Catatan Berkas Dokumen:</span>
              <p class="text-slate-300 bg-white/5 p-2 rounded-lg">${e.catatanDokumen}</p>
            </div>
          `),e.catatanSubstansi&&(n+=`
            <div class="mt-2">
              <span class="text-indigo-400 font-bold block mb-0.5">Catatan Isi Proposal & RAB:</span>
              <p class="text-slate-300 bg-white/5 p-2 rounded-lg">${e.catatanSubstansi}</p>
            </div>
          `),e.catatanKuesioner&&(n+=`
            <div class="mt-2">
              <span class="text-purple-400 font-bold block mb-0.5">Catatan Kuesioner:</span>
              <p class="text-slate-300 bg-white/5 p-2 rounded-lg">${e.catatanKuesioner}</p>
            </div>
          `),e.requestedBy&&(n+=`
            <div class="mt-3 text-[10px] text-slate-500 font-mono">
              Diminta oleh: <span class="text-slate-400 font-semibold">${e.requestedBy}</span>
              ${e.requestedAt?` &bull; ${new Date(e.requestedAt).toLocaleString(`id-ID`)}`:``}
            </div>
          `),_&&(_.innerHTML=n),y){let e=R.currentUser&&(R.currentUser.uid===t.userId||R.currentUser.role===`admin`);y.style.display=e?`inline-flex`:`none`,y.onclick=async()=>{z&&z.close(),De(t)}}}else g.classList.add(`hidden`)}let b=t.status===`Perlu Revisi`;if((t.status===`Draft`||b)&&R.currentUser&&(R.currentUser.role===`peserta`||R.currentUser.role===`admin`)&&B&&V){B.classList.remove(`hidden`);let e=B.querySelector(`span`);e&&(e.textContent=b?`Perbaiki Proposal (Revisi)`:`Edit Draft`),b&&R.currentUser?.role!==`admin`?V.classList.add(`hidden`):V.classList.remove(`hidden`),B.onclick=async()=>{if(R.currentUser&&R.currentUser.role===`peserta`){let e=await Ce();if(!e.active){O(e.reason,`error`);return}}z&&z.close(),De(t)},V.onclick=async()=>{if(confirm(`Apakah Anda yakin ingin menghapus draf proposal ini secara permanen?`)){z&&z.close(),P(`Menghapus draf...`);try{await x(t.id),O(`Draf proposal berhasil dihapus.`,`success`),window.dispatchEvent(new CustomEvent(`krenova:proposalSaved`))}catch(e){O(A(e),`error`)}finally{N()}}}}else B&&B.classList.add(`hidden`),V&&V.classList.add(`hidden`);let C=document.getElementById(`detail-video-link`),w=document.getElementById(`detail-video-container`),T=document.getElementById(`detail-video-text`);w&&C&&T&&(t.videoUrl?(w.classList.remove(`hidden`),C.href=t.videoUrl,T.textContent=`Link Video Tersedia`):(C.href=`#`,T.textContent=`Video tidak dilampirkan`));let E=t.proposalContent||{},D=(e,t)=>{let n=document.getElementById(e);n&&(n.innerHTML=t||`Tidak ada konten.`)};D(`detail-abstrak`,E.abstrak),D(`detail-background`,E.background),D(`detail-objectives`,E.objectives),D(`detail-benefits`,E.benefits),D(`detail-keunggulan`,E.keunggulan),D(`detail-aspek`,E.aspek),D(`detail-penerapan`,E.penerapan),D(`detail-budget`,E.budget);let k=t.questionnaire||{};i(`det-q-orisinalitas1`,k.orisinalitas1),i(`det-q-orisinalitas2`,k.orisinalitas2),i(`det-q-orisinalitas3`,k.orisinalitas3),i(`det-q-penerapan1`,k.penerapan1),i(`det-q-penerapan2`,k.penerapan2),i(`det-q-penerapan3`,k.penerapan3),i(`det-q-manfaat1`,k.manfaat1),i(`det-q-manfaat2`,k.manfaat2),i(`det-q-manfaat3`,k.manfaat3),i(`det-q-manfaat4`,k.manfaat4),i(`det-q-manfaat5`,k.manfaat5),i(`det-q-keberlangsungan1`,k.keberlangsungan1),i(`det-q-keberlangsungan2`,k.keberlangsungan2);let j=(e,t,n)=>{let r=document.getElementById(e),i=document.getElementById(t);r&&i&&(r.innerHTML=``,n&&n.length>0?(i.classList.add(`hidden`),r.classList.remove(`hidden`),n.forEach(e=>{let t=document.createElement(`a`);t.href=e,t.target=`_blank`,t.className=`block rounded-lg overflow-hidden border border-white/5 aspect-square bg-white/5 hover:border-indigo-500/30 transition-all`,t.innerHTML=`<img src="${e}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300">`,r.appendChild(t)})):(r.classList.add(`hidden`),i.classList.remove(`hidden`)))};j(`detail-product-photos-grid`,`detail-product-photos-empty`,t.productPhotosUrls),j(`detail-activity-photos-grid`,`detail-activity-photos-empty`,t.activityPhotosUrls);let M=document.getElementById(`detail-juri-scores-summary`);M&&(!R.currentUser||R.currentUser.role!==`admin`?M.classList.add(`hidden`):m(t.id).then(e=>{if(e&&e.length>0){M.classList.remove(`hidden`);let t=e.reduce((e,t)=>e+t.scores.orisinalitas,0),n=e.reduce((e,t)=>e+t.scores.penerapan,0),r=e.reduce((e,t)=>e+t.scores.manfaat,0),a=e.reduce((e,t)=>e+t.scores.keberlangsungan,0),o=e.reduce((e,t)=>e+t.average,0),s=e.length;i(`det-score-orisinalitas`,(t/s).toFixed(1)),i(`det-score-penerapan`,(n/s).toFixed(1)),i(`det-score-manfaat`,(r/s).toFixed(1)),i(`det-score-keberlangsungan`,(a/s).toFixed(1)),i(`det-score-avg`,(o/s).toFixed(2));let c=document.getElementById(`detail-comments-container`);c&&(c.innerHTML=e.map(e=>`
                <div class="border-b border-white/5 pb-1 mb-1 last:border-b-0">
                  <span class="font-bold text-slate-300 text-[11px]">${e.juriName}:</span>
                  <p class="italic text-[11px] text-slate-400 mt-0.5">"${e.comment||`Tidak ada catatan.`}"</p>
                </div>
              `).join(``))}else M.classList.add(`hidden`)}).catch(e=>{console.warn(`Gagal mengambil evaluasi juri:`,e),M.classList.add(`hidden`)}));let ee=document.getElementById(`tab-det-ai-analysis`);ee&&(R.currentUser&&(R.currentUser.role===`admin`||R.currentUser.role===`juri`)?ee.classList.remove(`hidden`):ee.classList.add(`hidden`)),Ge=null,S(),z||=document.getElementById(`modal-proposal-detail`),z?z.open||z.showModal():(console.error(`Modal element #modal-proposal-detail tidak ditemukan di DOM.`),O(`Gagal menampilkan jendela detail proposal.`,`error`)),N()}catch(e){console.error(`Gagal memuat detail proposal:`,e),O(`Gagal memuat detail proposal.`,`error`)}finally{N()}}function H(e){if(!e||typeof e!=`string`)return!1;let t=e.split(`?`)[0].toLowerCase();return t.endsWith(`.jpg`)||t.endsWith(`.jpeg`)||t.endsWith(`.png`)||t.endsWith(`.webp`)||t.endsWith(`.gif`)||t.endsWith(`.svg`)||t.endsWith(`.bmp`)||e.startsWith(`data:image/`)}function qe(e){return!e||typeof e!=`string`?!1:e.split(`?`)[0].toLowerCase().endsWith(`.pdf`)||e.startsWith(`data:application/pdf`)}async function Je(e){let t=window.open(``,`_blank`);if(!t){O(`Gagal membuka jendela cetak. Pastikan pop-up diizinkan.`,`warning`);return}let n=e.title||e.judul_inovasi||`Proposal Inovasi`,r=e.fullName||e.nama_inovator||e.nama_email||`-`,i=e.authorEmail||e.email||`-`,a=e.phone||e.noHp||`-`,o=e.tahun||e.year||2027,s=e.bidang||e.category||`-`,c=e.kategoriPengusul||e.kategori||`-`,l=e.address||e.alamat||`-`,u=parseFloat(e.latitude),d=parseFloat(e.longitude),f=Number.isFinite(u)&&Number.isFinite(d),p=f?u.toFixed(6):`-`,m=f?d.toFixed(6):`-`,h=e.statusTim||(e.nama_anggota1?`Kelompok`:`Perorangan`),g=e.anggota||[e.nama_anggota1,e.nama_anggota2,e.nama_anggota3,e.nama_anggota4].filter(Boolean),_=h===`Kelompok`&&g&&g.length>0?g.map(e=>`<li>${e}</li>`).join(``):`<li>Tidak ada (Perorangan)</li>`,v=e.proposalContent||e.isi_proposal||{},y=e.questionnaire||e.kuesioner||{},b=e.teamPhotoUrl||e.foto_peserta||e.data_dukung?.foto_peserta||null,x=[];Array.isArray(e.productPhotosUrls)?x=e.productPhotosUrls:Array.isArray(e.foto_produk)?x=e.foto_produk:Array.isArray(e.data_dukung?.foto_produk)&&(x=e.data_dukung.foto_produk);let S=[];Array.isArray(e.activityPhotosUrls)?S=e.activityPhotosUrls:Array.isArray(e.foto_kegiatan)?S=e.foto_kegiatan:Array.isArray(e.data_dukung?.foto_kegiatan)&&(S=e.data_dukung.foto_kegiatan);let C=e.identityDocUrl||e.identitas_peserta||e.data_dukung?.identitas_peserta||null,w=e.originalityDocUrl||e.pernyataan_keaslian||e.data_dukung?.pernyataan_keaslian||null,T=e.approvalDocUrl||e.lembar_pengesahan||e.data_dukung?.lembar_pengesahan||null,E=e.videoUrl||e.video||e.data_dukung?.video||null,D=[];b&&D.push({url:b,cap:`Foto Inovator / Tim`,badge:`Foto Tim`}),x.forEach((e,t)=>{e&&D.push({url:e,cap:`Foto Produk / Dokumentasi #${t+1}`,badge:`Produk ${t+1}`})}),S.forEach((e,t)=>{e&&D.push({url:e,cap:`Foto Kegiatan #${t+1}`,badge:`Kegiatan ${t+1}`})}),C&&H(C)&&D.push({url:C,cap:`Identitas Peserta (KTP / Kartu Pelajar)`,badge:`Identitas`}),w&&H(w)&&D.push({url:w,cap:`Surat Pernyataan Keaslian Inovasi`,badge:`Keaslian`}),T&&H(T)&&D.push({url:T,cap:`Lembar Pengesahan Resmi`,badge:`Pengesahan`}),Array.isArray(e.photos)&&e.photos.forEach((e,t)=>{e&&!D.some(t=>t.url===e)&&D.push({url:e,cap:`Foto Dokumentasi Tambahan #${t+1}`,badge:`Dokumentasi`})});let k=[];C&&(qe(C)||!H(C))&&k.push({label:`Identitas Peserta (KTP / Kartu Pelajar)`,url:C,badge:`KTP / Identitas`}),w&&(qe(w)||!H(w))&&k.push({label:`Surat Pernyataan Keaslian Inovasi`,url:w,badge:`Surat Keaslian`}),T&&(qe(T)||!H(T))&&k.push({label:`Lembar Pengesahan Resmi`,url:T,badge:`Lembar Pengesahan`}),[((e,t,n=`doc`)=>t?n===`link`?`<tr>
        <td style="font-weight:600; width: 45%;">${e}</td>
        <td><span class="video-text">${t}</span></td>
      </tr>`:H(t)||n===`photo`?`<tr>
        <td style="font-weight:600; width: 45%;">${e}</td>
        <td><span class="badge-status badge-img">✓ Foto Terlampir (Ditampilkan pada Galeri Foto)</span></td>
      </tr>`:`<tr>
      <td style="font-weight:600; width: 45%;">${e}</td>
    </tr>`:`<tr>
        <td style="font-weight:600; width: 45%;">${e}</td>
        <td><span class="badge-status badge-empty">Tidak diunggah</span></td>
      </tr>`)(`Tautan Video Hasil Inovasi`,E,`link`)].join(``);let A=k.length?`<div class="pdf-embeds-section">
        <h3 style="font-size: 13.5px; margin-top: 25px; margin-bottom: 12px; color: #1e3a8a; font-weight: 700; text-transform: uppercase;">
          Lampiran Berkas PDF (${k.length} Dokumen)
        </h3>
        ${k.map(e=>`
            <div class="pdf-embed-wrapper">
              <div class="pdf-embed-header">
                <div class="pdf-embed-title">
                  <span class="gallery-badge" style="background:#fee2e2; color:#991b1b;">PDF</span>
                  <strong>${e.label}</strong>
                </div>
               
              </div>
              <div class="pdf-frame-container">
                <iframe src="${e.url}#toolbar=0" class="pdf-embed-element" title="${e.label}">
                  <embed src="${e.url}" type="application/pdf" class="pdf-embed-element" />
                </iframe>
              </div>
            </div>
          `).join(``)}
      </div>`:``,j=D.length?`<div class="gallery">${D.map(e=>`<figure class="gallery-item">
              <div class="gallery-img-container">
                <img src="${e.url}" alt="${e.cap}" loading="eager">
              </div>
              <figcaption>
                <span class="gallery-badge">${e.badge||`Foto`}</span>
                <span>${e.cap}</span>
              </figcaption>
            </figure>`).join(``)}</div>`:`<div style="color:#94a3b8; font-style:italic; padding: 12px; background: #f8fafc; border-radius: 8px; border: 1px dashed #cbd5e1;">Tidak ada foto yang diunggah.</div>`,M=`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="utf-8">
      <title>Proposal Krenova: ${n}</title>
      <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
      <style>
        body {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          color: #1e293b;
          line-height: 1.6;
          margin: 40px;
          font-size: 13.5px;
          background-color: #fff;
        }
        h1 {
          font-size: 22px;
          margin-bottom: 5px;
          color: #0f172a;
          text-align: center;
          font-weight: 800;
        }
        .subtitle {
          text-align: center;
          color: #4f46e5;
          font-size: 14px;
          margin-bottom: 30px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .section {
          margin-bottom: 25px;
          page-break-inside: avoid;
        }
        .section h2 {
          font-size: 14px;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 6px;
          color: #1e3a8a;
          margin-bottom: 12px;
          text-transform: uppercase;
          font-weight: 700;
          letter-spacing: 0.5px;
        }
        .identity-wrapper {
          display: flex;
          gap: 20px;
          align-items: flex-start;
        }
        .identity-fields {
          flex: 1;
        }
        .team-photo-box {
          width: 130px;
          flex-shrink: 0;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          overflow: hidden;
          background: #f8fafc;
          text-align: center;
          page-break-inside: avoid;
        }
        .team-photo-box img {
          width: 100%;
          height: 155px;
          object-fit: cover;
          display: block;
        }
        .team-photo-label {
          font-size: 10px;
          font-weight: 700;
          color: #475569;
          padding: 4px 6px;
          background: #f1f5f9;
          border-top: 1px solid #e2e8f0;
          text-transform: uppercase;
        }
        .grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 15px;
        }
        .info-item {
          margin-bottom: 8px;
        }
        .info-label {
          font-weight: 700;
          font-size: 10px;
          color: #64748b;
          text-transform: uppercase;
          display: block;
          margin-bottom: 2px;
        }
        .info-val {
          font-size: 13px;
          color: #1e293b;
        }
        .table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
          font-size: 12.5px;
        }
        .table th, .table td {
          border: 1px solid #e2e8f0;
          padding: 8px 12px;
          text-align: left;
        }
        .table th {
          background-color: #f8fafc;
          font-weight: 700;
          color: #475569;
        }
        .badge-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 600;
        }
        .badge-pdf {
          background-color: #f0fdf4;
          color: #166534;
          border: 1px solid #bbf7d0;
        }
        .badge-img {
          background-color: #eff6ff;
          color: #1e40af;
          border: 1px solid #bfdbfe;
        }
        .badge-empty {
          color: #94a3b8;
          font-style: italic;
          font-size: 12px;
        }
        .video-text {
          font-family: monospace;
          font-size: 11.5px;
          color: #1e293b;
          background: #f8fafc;
          padding: 3px 8px;
          border-radius: 4px;
          border: 1px solid #e2e8f0;
          word-break: break-all;
          display: inline-block;
        }
        .rich-text {
          font-size: 13px;
          color: #334155;
          background: #fafafa;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #f1f5f9;
        }
        .rich-text p {
          margin-top: 0;
          margin-bottom: 8px;
        }
        .rich-text p:last-child {
          margin-bottom: 0;
        }
        ol.q-list {
          padding-left: 20px;
          margin: 0;
        }
        ol.q-list li {
          margin-bottom: 12px;
        }
        .q-question {
          font-weight: 600;
          color: #0f172a;
          font-size: 13px;
        }
        .q-answer {
          color: #475569;
          font-style: italic;
          margin-top: 4px;
          font-size: 12.5px;
          background-color: #f8fafc;
          padding: 6px 10px;
          border-left: 2px solid #cbd5e1;
        }
        .gallery {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-top: 12px;
        }
        .gallery-item {
          margin: 0;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          overflow: hidden;
          page-break-inside: avoid;
          background: #ffffff;
          display: flex;
          flex-direction: column;
        }
        .gallery-img-container {
          background-color: #f8fafc;
          padding: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 200px;
          max-height: 300px;
          overflow: hidden;
        }
        .gallery-item img {
          max-width: 100%;
          max-height: 280px;
          width: auto;
          height: auto;
          object-fit: contain;
          display: block;
          margin: 0 auto;
        }
        .gallery-item figcaption {
          font-size: 11px;
          font-weight: 600;
          color: #334155;
          padding: 7px 10px;
          background: #f1f5f9;
          border-top: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          text-align: center;
        }
        .gallery-badge {
          background: #e0e7ff;
          color: #3730a3;
          font-size: 9.5px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 4px;
          text-transform: uppercase;
        }
        .pdf-embeds-section {
          margin-top: 25px;
        }
        .pdf-embed-wrapper {
          margin-top: 18px;
          border: 1px solid #cbd5e1;
          border-radius: 8px;
          overflow: hidden;
          background: #ffffff;
          page-break-inside: avoid;
        }
        .pdf-embed-header {
          padding: 8px 14px;
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
        }
        .pdf-embed-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: #0f172a;
        }
        .pdf-frame-container {
          width: 100%;
          height: 680px;
          background: #f1f5f9;
        }
        .pdf-embed-element {
          width: 100%;
          height: 100%;
          border: none;
          display: block;
        }
        .print-header-actions {
          display: flex;
          justify-content: flex-end;
          margin-bottom: 25px;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 15px;
        }
        .print-btn {
          background-color: #4f46e5;
          color: white;
          border: none;
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 700;
          border-radius: 6px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .print-btn:hover {
          background-color: #4338ca;
        }
        @media print {
          body {
            margin: 20px;
          }
          .print-header-actions {
            display: none;
          }
          .gallery {
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
          }
          .gallery-item {
            page-break-inside: avoid;
            border: 1px solid #cbd5e1 !important;
          }
          .team-photo-box img,
          .gallery-item img {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .pdf-embed-wrapper {
            page-break-before: always;
            page-break-inside: avoid;
            margin-top: 20px;
          }
          .pdf-frame-container {
            height: 950px;
          }
          .badge-pdf,
          .badge-img,
          .gallery-badge,
          .video-text {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .print-map-box {
            page-break-inside: avoid;
          }
        }
        .print-map-box {
          margin-top: 10px;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          overflow: hidden;
          background: #f8fafc;
        }
        #print-proposal-map {
          width: 100%;
          height: 260px;
        }
        .print-map-coords {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 8px;
          padding: 8px 12px;
          font-size: 12px;
          background: #f1f5f9;
          border-top: 1px solid #cbd5e1;
          color: #1e293b;
        }
      </style>
      ${f?`<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />`:``}
    </head>
    <body>
      <div class="print-header-actions">
        <button class="print-btn" onclick="window.print()">
          <svg style="width: 16px; height: 16px; fill: currentColor;" viewBox="0 0 24 24"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></svg>
          Cetak Dokumen
        </button>
      </div>

      <h1>PROPOSAL INOVASI KRENOVA 2027</h1>
      <div class="subtitle">${n}</div>

      <div class="section">
        <h2>Identitas Proposal & Pengusul</h2>
        <div class="identity-wrapper">
          <div class="identity-fields">
            <div class="grid">
              <div>
                <div class="info-item">
                  <span class="info-label">ID Proposal</span>
                  <span class="info-val" style="font-family: monospace; font-weight: 600;">${e.id}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Nama Inovator / Ketua Tim</span>
                  <span class="info-val">${r}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Email Pengusul</span>
                  <span class="info-val">${i}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">No. Telepon / WA</span>
                  <span class="info-val">${a}</span>
                </div>
              </div>

              <div>
                <div class="info-item">
                  <span class="info-label">Tahun Pelaksanaan</span>
                  <span class="info-val">${o}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Bidang Lomba</span>
                  <span class="info-val">${s}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Kategori Lomba</span>
                  <span class="info-val">${c}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Status Anggota</span>
                  <span class="info-val">${h}</span>
                </div>
              </div>
            </div>

            <div class="grid">
              <div>
                <div class="info-item">
                  <span class="info-label">Alamat Lengkap</span>
                  <span class="info-val">${l}</span>
                </div>
              </div>
              <div>
                <div class="info-item">
                  <span class="info-label">Koordinat Lokasi</span>
                  <span class="info-val">${p}, ${m}</span>
                </div>
              </div>
            </div>

            <div class="info-item" style="margin-top: 5px;">
              <span class="info-label">Anggota Kelompok</span>
              <span class="info-val">
                <ul style="margin: 0; padding-left: 20px;">
                  ${_}
                </ul>
              </span>
            </div>
          </div>

          ${b?`
            <div class="team-photo-box">
              <img src="${b}" alt="Foto Inovator / Tim">
              <div class="team-photo-label">Foto Inovator / Tim</div>
            </div>
          `:``}
        </div>
      </div>

     

      <div class="section">
        <h2>A. Abstrak / Ringkasan</h2>
        <div class="rich-text">${v.abstrak||e.description||`Tidak ada konten.`}</div>
      </div>

      <div class="section">
        <h2>B. Latar Belakang</h2>
        <div class="rich-text">${v.background||v.latar_belakang||`Tidak ada konten.`}</div>
      </div>

      <div class="section">
        <h2>C. Maksud dan Tujuan</h2>
        <div class="rich-text">${v.objectives||v.maksud_tujuan||`Tidak ada konten.`}</div>
      </div>

      <div class="section">
        <h2>D. Manfaat Inovasi</h2>
        <div class="rich-text">${v.benefits||v.manfaat||`Tidak ada konten.`}</div>
      </div>

      <div class="section">
        <h2>E. Keunggulan Inovasi</h2>
        <div class="rich-text">${v.keunggulan||`Tidak ada konten.`}</div>
      </div>

      <div class="section">
        <h2>F. Aspek Inovasi</h2>
        <div class="rich-text">${v.aspek||`Tidak ada konten.`}</div>
      </div>

      <div class="section">
        <h2>G. Penerapan Inovasi</h2>
        <div class="rich-text">${v.penerapan||`Tidak ada konten.`}</div>
      </div>

      <div class="section">
        <h2>H. Anggaran Biaya</h2>
        <div class="rich-text">${v.budget||v.anggaran||`Tidak ada konten.`}</div>
      </div>

      <div class="section" style="page-break-before: always;">
        <h2>Berkas Pendukung</h2>
        <table class="table">
         
          <tbody>
            
            <tr>
            <td style="font-weight:600;">Tautan Video Hasil Inovasi</td>
            <td><a href="${E}" target="_blank">${E}</a></td>
            </tr>
          </tbody>
        </table>

        
      </div>

      <div class="section" style="page-break-before: always;">
        <h2>Foto Hasil Inovasi & Dokumentasi Kegiatan (${D.length} Foto)</h2>
        ${j}
      </div>

      <div class="section" style="page-break-before: always;">
          ${A}
      </div>

      <div class="section" style="page-break-before: always;">
        <h2>Kuesioner Penilaian Mandiri</h2>

        <h3 style="font-size: 13px; margin-top: 15px; color: #1e3a8a; font-weight: 700;">A. ORISINALITAS DAN KEPIONIRAN</h3>
        <ol class="q-list">
          <li>
            <div class="q-question">Apakah temuan benar-benar asli milik saudara?</div>
            <div class="q-answer">${y.orisinalitas1||`-`}</div>
          </li>
          <li>
            <div class="q-question">Apakah ide/inovasi hasil pengembangan sebelumnya? Apabila Jawaban "Iya" Pengembangan ada di bagian apa?</div>
            <div class="q-answer">${y.orisinalitas2||`-`}</div>
          </li>
          <li>
            <div class="q-question">Apakah ada inovasi sejenis? Jika ada apa perbedaan inovasi yang anda miliki?</div>
            <div class="q-answer">${y.orisinalitas3||`-`}</div>
          </li>
        </ol>

        <h3 style="font-size: 13px; margin-top: 20px; color: #1e3a8a; font-weight: 700;">B. PENERAPAN DI MASYARAKAT</h3>
        <ol class="q-list" start="4">
          <li>
            <div class="q-question">Apakah sudah dilakukan Ujicoba pada lingkungan yang relevan? Dimana dan Bagaimana hasil penerapannya?</div>
            <div class="q-answer">${y.penerapan1||`-`}</div>
          </li>
          <li>
            <div class="q-question">Apakah inovasi yang di hasilkan sudah siap terapkan? Siapakah yang menerapkan?</div>
            <div class="q-answer">${y.penerapan2||`-`}</div>
          </li>
          <li>
            <div class="q-question">Skala jangkauan penerapan pada skala apa (Nasional/Provinsi/Kab dan Kota/Kecamatan/Desa)?</div>
            <div class="q-answer">${y.penerapan3||`-`}</div>
          </li>
        </ol>

        <h3 style="font-size: 13px; margin-top: 20px; color: #1e3a8a; font-weight: 700;">C. MANFAAT</h3>
        <ol class="q-list" start="7">
          <li>
            <div class="q-question">Apakah inovasi yang dihasilkan dapat menyelesaikan permasalahan aktual saat ini? Jelaskan?</div>
            <div class="q-answer">${y.manfaat1||`-`}</div>
          </li>
          <li>
            <div class="q-question">Apakah inovasi dapat meningkatkan proses produksi/efisiensi? Jelaskan</div>
            <div class="q-answer">${y.manfaat2||`-`}</div>
          </li>
          <li>
            <div class="q-question">Apakah memberi manfaat kelingkungan? Dalam bentuk apa?</div>
            <div class="q-answer">${y.manfaat3||`-`}</div>
          </li>
          <li>
            <div class="q-question">Apakah menyerap tenaga kerja pada proses produksi? Berapa?</div>
            <div class="q-answer">${y.manfaat4||`-`}</div>
          </li>
          <li>
            <div class="q-question">Apakah dapat meningkatkan pendapatan masyarakat? Berapa?</div>
            <div class="q-answer">${y.manfaat5||`-`}</div>
          </li>
        </ol>

        <h3 style="font-size: 13px; margin-top: 20px; color: #1e3a8a; font-weight: 700;">D. KEBERLANGSUNGAN / KOMERSIALISASI</h3>
        <ol class="q-list" start="12">
          <li>
            <div class="q-question">Berapa persen penyerapan penggunaan sumberdaya lokal (SDM dan Bahan baku lokal)?</div>
            <div class="q-answer">${y.keberlangsungan1||`-`}</div>
          </li>
          <li>
            <div class="q-question">Apakah ketersediaan bahan baku kontinyu secara kualitas dan kuantitas?</div>
            <div class="q-answer">${y.keberlangsungan2||`-`}</div>
          </li>
        </ol>
      </div>

       <div class="section">
        <h2>Peta &amp; Titik Lokasi Inovasi</h2>
        ${f?`
          <div class="print-map-box">
            <div id="print-proposal-map"></div>
            <div class="print-map-coords">
              <span><strong>Titik Koordinat:</strong> Latitude ${p}, Longitude ${m}</span>
              <a href="https://www.google.com/maps?q=${p},${m}" target="_blank" style="color: #2563eb; text-decoration: underline;">Buka di Google Maps</a>
            </div>
          </div>
        `:`<div style="padding: 12px; border: 1px dashed #cbd5e1; border-radius: 6px; font-size: 12px; color: #64748b;">Titik koordinat lokasi belum ditentukan.</div>`}
      </div>
      ${f?`
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"><\/script>
        <script>
          (function () {
            if (typeof L === "undefined") return;
            var map = L.map("print-proposal-map", { zoomControl: false, attributionControl: true }).setView([${p}, ${m}], 15);
            L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
              attribution: "&copy; OpenStreetMap"
            }).addTo(map);
            L.marker([${p}, ${m}]).addTo(map)
              .bindPopup(${JSON.stringify(`${n} (${p}, ${m})`)})
              .openPopup();
          })();
        <\/script>
      `:``}
    </body>
    </html>
  `;t.document.write(M),t.document.close()}function Ye(){Ue(),Be&&!Be.dataset.bound&&(Be.dataset.bound=`true`,Be.addEventListener(`click`,()=>{let e=z||document.getElementById(`modal-proposal-detail`);e&&e.close()})),Ve&&!Ve.dataset.bound&&(Ve.dataset.bound=`true`,Ve.addEventListener(`click`,async()=>{R.activeDetailProposal&&await Je(R.activeDetailProposal)}));let e=document.querySelectorAll(`.tab-det`);e.forEach(t=>{He.has(t)||(He.add(t),t.addEventListener(`click`,()=>{e.forEach(e=>{e.classList.remove(`active`,`border-indigo-500`,`text-white`),e.classList.add(`border-transparent`,`text-slate-400`)}),t.classList.add(`active`,`border-indigo-500`,`text-white`),t.classList.remove(`border-transparent`,`text-slate-400`),document.querySelectorAll(`.tab-det-panel`).forEach(e=>e.classList.add(`hidden`));let n=t.id.replace(`tab-`,`panel-`),r=document.getElementById(n);r&&r.classList.remove(`hidden`),n===`panel-det-overview`&&R.detailMap&&setTimeout(()=>R.detailMap.invalidateSize(),100),n===`panel-det-ai-analysis`&&R.activeDetailProposal&&Ge!==R.activeDetailProposal.id&&(Ge=R.activeDetailProposal.id,I(async()=>{let{initAIAnalysisTab:e,initAISettingsEvents:t}=await import(`./ai-analysis-CRIpWk9Y.js`);return{initAIAnalysisTab:e,initAISettingsEvents:t}},__vite__mapDeps([26,27,2,1,28,29,30,31]),import.meta.url).then(({initAIAnalysisTab:e,initAISettingsEvents:t})=>{t(),e(R.activeDetailProposal)}))}))})}async function Xe(){if(!R.currentUser)return;let e=await r(R.currentUser.uid),t=e.length,n=e.filter(e=>e.status===`Draft`).length,i=e.filter(e=>e.status===`Perlu Revisi`).length,a=e.filter(e=>e.status===`Submitted`||e.status===`Under Review`||e.status===`Approved`||e.status===`Rejected`).length,o=e.filter(e=>e.status===`Accepted`).length,s=document.getElementById(`peserta-stat-total`),c=document.getElementById(`peserta-stat-draft`),l=document.getElementById(`peserta-stat-submitted`),u=document.getElementById(`peserta-stat-accepted`);s&&(s.textContent=t),c&&(c.textContent=n),l&&(l.textContent=a),u&&(u.textContent=o);let d=document.getElementById(`peserta-quota-full-alert`);d&&(t>=2?d.classList.remove(`hidden`):d.classList.add(`hidden`));let f=document.getElementById(`peserta-filter-revisi-count`);f&&(i>0?(f.textContent=i,f.classList.remove(`hidden`)):f.classList.add(`hidden`));let p=document.getElementById(`peserta-revision-alert-banner`),m=document.getElementById(`btn-peserta-view-revisi`);p&&(i>0?(p.classList.remove(`hidden`),m&&(m.onclick=()=>{let t=document.querySelector(`#panel-peserta-proposals .tab-filter[data-filter="Perlu Revisi"]`);t?t.click():Ze(e,`Perlu Revisi`)})):p.classList.add(`hidden`)),Ze(e,`all`)}function Ze(e,t=`all`){let n=document.getElementById(`peserta-proposals-grid`),r=document.getElementById(`peserta-proposals-empty`);if(!n)return;n.innerHTML=``;let i=t===`all`?e:e.filter(e=>t===`Draft`?e.status===`Draft`:t===`Perlu Revisi`?e.status===`Perlu Revisi`:t===`Submitted`?e.status===`Submitted`||e.status===`Under Review`||e.status===`Approved`||e.status===`Rejected`:t===`Accepted`?e.status===`Accepted`:e.status===t);i.length===0?(n.classList.add(`hidden`),r&&r.classList.remove(`hidden`)):(r&&r.classList.add(`hidden`),n.classList.remove(`hidden`),i.forEach(e=>{let t=document.createElement(`div`);t.className=`glass-card rounded-2xl p-6 flex flex-col justify-between cursor-pointer animate-fade-in-up`;let r=`bg-indigo-500/10 text-indigo-400 border-indigo-500/20`,i=`bg-indigo-400`;e.status===`Draft`?(r=`bg-slate-500/10 text-slate-400 border-slate-500/20`,i=`bg-slate-400`):e.status===`Perlu Revisi`?(r=`bg-amber-500/15 text-amber-300 border-amber-500/40 animate-pulse`,i=`bg-amber-400`):e.status===`Under Review`?(r=`bg-cyan-500/10 text-cyan-400 border-cyan-500/20`,i=`bg-cyan-400`):e.status===`Approved`||e.status===`Accepted`?(r=`bg-emerald-500/10 text-emerald-400 border-emerald-500/20`,i=`bg-emerald-400`):e.status===`Rejected`&&(r=`bg-red-500/10 text-red-400 border-red-500/20`,i=`bg-red-400`);let a=new Date(e.updatedAt||Date.now()).toLocaleDateString(`id-ID`,{day:`numeric`,month:`short`,year:`numeric`});t.innerHTML=`
      <div class="space-y-4">
        <div class="flex items-start justify-between gap-2">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${r}">
            <span class="w-1.5 h-1.5 rounded-full ${i}"></span>
            ${e.status}
          </span>
          <span class="text-xs text-slate-500 font-mono">${a}</span>
        </div>

        <div>
          <h3 class="font-display font-bold text-white text-base line-clamp-1 hover:text-indigo-400 transition-colors">${e.title}</h3>
          <p class="text-xs text-slate-400 line-clamp-2 mt-2 leading-relaxed">${e.description||`-`}</p>
        </div>
      </div>

      <div class="border-t border-white/5 pt-4 mt-6 flex items-center justify-between text-xs text-slate-500">
        <span class="flex items-center gap-1.5">
          <i data-lucide="tag" class="w-4 h-4 text-indigo-400"></i>
          <span>${e.bidang||e.category||`Inovasi`}</span>
        </span>
        <div class="flex items-center gap-3">
          <button type="button" class="btn-print-peserta inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors" title="Cetak Proposal">
            <i data-lucide="printer" class="w-3.5 h-3.5"></i>
          </button>
          <span class="font-medium text-indigo-400 group-hover:underline">Buka &rarr;</span>
        </div>
      </div>
    `,t.querySelector(`.btn-print-peserta`)?.addEventListener(`click`,t=>{t.stopPropagation(),Je(e)}),t.addEventListener(`click`,()=>Ke(e)),n.appendChild(t)}),S())}function Qe(){if(!R.currentUser)return;let e=document.getElementById(`profile-name`),t=document.getElementById(`profile-phone`),n=document.getElementById(`profile-address`),r=document.getElementById(`profile-kategori`);e&&(e.value=R.currentUser.fullName||``),t&&(t.value=R.currentUser.phone||``),n&&(n.value=R.currentUser.address||``),r&&(r.value=R.currentUser.kategori||`Pelajar`)}function $e(e){let t=document.querySelectorAll(`#panel-peserta-proposals .tab-filter`);t.forEach(e=>{e.addEventListener(`click`,()=>{t.forEach(e=>{e.className=`tab-filter px-4 py-2 text-sm font-semibold rounded-lg hover:bg-white/5 border border-transparent text-slate-400 transition-all`}),e.className=`tab-filter px-4 py-2 text-sm font-semibold rounded-lg bg-white/5 border border-white/10 text-white transition-all`;let n=e.getAttribute(`data-filter`);R.currentUser&&r(R.currentUser.uid).then(e=>Ze(e,n))})});let n=document.getElementById(`form-profile-editor`);n&&n.addEventListener(`submit`,async t=>{if(t.preventDefault(),!R.currentUser)return;let n=document.getElementById(`profile-name`)?.value.trim(),r=document.getElementById(`profile-phone`)?.value.trim(),i=document.getElementById(`profile-address`)?.value.trim(),a=document.getElementById(`profile-kategori`)?.value;P(`Menyimpan profil...`);try{let t=await E(R.currentUser.uid,{fullName:n,phone:r,address:i,kategori:a});R.currentUser={...R.currentUser,...t},O(`Profil berhasil disimpan.`,`success`),typeof e==`function`&&e(R.currentUser)}catch(e){O(A(e),`error`)}finally{N()}})}var U=null,et=(e=``)=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);async function tt(){if(!R.currentUser)return;let e=await g(R.currentUser?.role),t=await a(R.currentUser.uid),n=e.filter(e=>e.status===`Approved`).length,r=t.length,i=n-r,o=document.getElementById(`juri-stat-total`),s=document.getElementById(`juri-stat-scored`),c=document.getElementById(`juri-stat-unscored`);o&&(o.textContent=n),s&&(s.textContent=r),c&&(c.textContent=Math.max(0,i))}async function nt(){if(!R.currentUser)return;ot();let e=await g(R.currentUser?.role),t=await a(R.currentUser.uid);U=await je(),rt(e,t,`unscored`)}function rt(e,t,n=`unscored`){let r=document.getElementById(`table-juri-proposals-body`),i=document.getElementById(`table-juri-empty`);if(!r)return;r.innerHTML=``;let a={};t.forEach(e=>{a[e.proposalId]=e});let o=[];n===`unscored`?o=e.filter(e=>e.status===`Approved`&&!a[e.id]):n===`scored`?o=e.filter(e=>e.status===`Approved`&&a[e.id]):n===`approved`?o=e.filter(e=>e.status===`Approved`):n===`rejected`&&(o=e.filter(e=>e.status===`Rejected`)),o.length===0?(r.classList.add(`hidden`),i&&i.classList.remove(`hidden`)):(i&&i.classList.add(`hidden`),r.classList.remove(`hidden`),o.forEach(e=>{let t=a[e.id],n=t?t.average.toFixed(2):`-`,i=document.createElement(`tr`);i.className=`hover:bg-white/5 transition-colors border-b border-white/5`,i.innerHTML=`
      <td class="px-6 py-4 font-semibold text-white truncate max-w-xs">${e.title}</td>
      <td class="px-6 py-4">${e.fullName||e.authorEmail}</td>
      <td class="px-6 py-4">${e.bidang||e.category||`-`}</td>
      <td class="px-6 py-4 font-mono font-bold ${t?`text-indigo-400`:`text-slate-500`}">${n}</td>
      <td class="px-6 py-4 text-right">
        <div class="flex items-center justify-end gap-2">
          <button class="btn-view-prop p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors" title="Lihat Detail">
            <i data-lucide="eye" class="w-4 h-4"></i>
          </button>
          <button class="btn-print-prop p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors" title="Cetak Proposal">
            <i data-lucide="printer" class="w-4 h-4"></i>
          </button>
          ${e.status===`Approved`?`
            <button class="btn-score-prop px-3 py-1.5 rounded-lg text-xs font-bold ${t?`bg-amber-500/10 text-amber-400 hover:bg-amber-500/20`:`bg-indigo-600 hover:bg-indigo-700 text-white shadow-md`} transition-all">
              ${t?`Ubah Nilai`:`Beri Nilai`}
            </button>
          `:``}
        </div>
      </td>
    `,i.querySelector(`.btn-view-prop`)?.addEventListener(`click`,()=>Ke(e)),i.querySelector(`.btn-print-prop`)?.addEventListener(`click`,()=>Je(e));let o=i.querySelector(`.btn-score-prop`);o&&o.addEventListener(`click`,()=>it(e,t)),r.appendChild(i)}),S())}async function it(e,t){let n=document.getElementById(`modal-juri-score`);if(!n)return;let r=document.getElementById(`score-proposal-id`),i=document.getElementById(`score-proposal-title`);r&&(r.value=e.id),i&&(i.textContent=e.title),U=await je();let a=document.getElementById(`score-criteria-fields`);a&&(a.innerHTML=U.criteria.map((e,n)=>{let r=e.id===`penerapan`?`implementasi`:e.id===`keberlangsungan`?`keberlanjutan`:e.id,i=t?.scores?.[e.id]??t?.scores?.[r]??80;return`<label class="bg-white/5 p-3.5 rounded-xl border border-white/5 flex items-center justify-between gap-4"><span class="text-xs font-semibold text-slate-300">${n+1}. ${et(e.name)}${U.useWeights?` <small class=\"text-indigo-300\">(${Number(e.weight)||0}%)</small>`:``}<small class=\"block text-slate-500 normal-case font-normal mt-1\">${et(e.description||``)}</small></span><input type="number" id="score-${et(e.id)}" min="1" max="100" value="${Number(i)||80}" required class="w-20 px-3 py-2 rounded-lg bg-slate-900 border border-white/10 text-center text-sm font-bold text-indigo-400"></label>`}).join(``));let o=document.getElementById(`score-comment`);o&&(o.value=t&&t.comment||``),at();let s=await Se(),c=n.querySelector(`button[type="submit"]`),l=document.getElementById(`juri-score-timeline-warning`);if(!l){l=document.createElement(`div`),l.id=`juri-score-timeline-warning`;let e=n.querySelector(`.p-6`)||n.firstElementChild;e&&e.insertAdjacentElement(`beforebegin`,l)}s.active?(l.classList.add(`hidden`),c&&(c.disabled=!1,c.classList.remove(`opacity-50`,`cursor-not-allowed`))):(l.className=`px-6 py-3 bg-amber-500/15 border-b border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5`,l.innerHTML=`<i data-lucide="alert-triangle" class="w-4 h-4 shrink-0 text-amber-400"></i><span><strong>Pemberitahuan Jadwal:</strong> ${s.reason} Penilaian disimpan dalam status pratinjau saja.</span>`,l.classList.remove(`hidden`),c&&(c.disabled=!0,c.classList.add(`opacity-50`,`cursor-not-allowed`))),S(),n.showModal()}function at(){let e=U||{criteria:[]},t=Ne(Object.fromEntries(e.criteria.map(({id:e})=>[e,Number(document.getElementById(`score-${e}`)?.value)||0])),e),n=document.getElementById(`score-avg-display`);if(n){n.textContent=t.toFixed(2);let r=n.previousElementSibling;r&&(r.textContent=e.useWeights===!1?`Total Nilai Akhir (maks. ${e.criteria.length*100}):`:`Rata-rata Nilai Akhir:`)}return t}function ot(){let e=document.querySelectorAll(`#panel-juri-penilaian .tab-jfilter`);e.forEach(t=>{t.dataset.bound!==`true`&&(t.dataset.bound=`true`,t.addEventListener(`click`,()=>{e.forEach(e=>{e.className=`tab-jfilter px-4 py-2 text-sm font-semibold rounded-lg hover:bg-white/5 border border-transparent text-slate-400 transition-all whitespace-nowrap`}),t.className=`tab-jfilter px-4 py-2 text-sm font-semibold rounded-lg bg-white/5 border border-white/10 text-white transition-all whitespace-nowrap`;let n=t.getAttribute(`data-jfilter`);R.currentUser&&Promise.all([g(R.currentUser?.role),a(R.currentUser.uid)]).then(([e,t])=>{rt(e,t,n)})}))})}function st(){ot();let e=document.getElementById(`form-juri-score`);e&&e.addEventListener(`submit`,async e=>{if(e.preventDefault(),!R.currentUser)return;let t=await Se();if(!t.active){O(t.reason,`error`);return}let n=document.getElementById(`score-proposal-id`)?.value;U||=await je();let r=Object.fromEntries(U.criteria.map(({id:e})=>[e,Number(document.getElementById(`score-${e}`)?.value)||0])),i=document.getElementById(`score-comment`)?.value.trim()||``,a=Ne(r,U);P(`Menyimpan penilaian...`);try{await b({proposalId:n,juriId:R.currentUser.uid,juriName:R.currentUser.fullName||R.currentUser.email,scores:r,average:a,comment:i}),O(`Penilaian berhasil disimpan.`,`success`),document.getElementById(`modal-juri-score`)?.close(),await nt(),await tt()}catch(e){O(A(e),`error`)}finally{N()}});let t=document.getElementById(`score-criteria-fields`);t&&!t.dataset.bound&&(t.dataset.bound=`true`,t.addEventListener(`input`,at),t.addEventListener(`blur`,e=>{if(!e.target.matches(`input[type="number"]`))return;let t=parseInt(e.target.value,10);(isNaN(t)||t<1)&&(t=1),t>100&&(t=100),e.target.value=t,at()},!0))}var W={proposals:[],bidang:[],visits:[],visitsAvailable:!1},ct=null,G=(e=``)=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function K(e){let t=new Intl.DateTimeFormat(`en`,{timeZone:`Asia/Jakarta`,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(e).reduce((e,t)=>(t.type!==`literal`&&(e[t.type]=t.value),e),{});return`${t.year}-${t.month}-${t.day}`}function q(e){if(!e)return null;let t=typeof e?.toDate==`function`?e.toDate():new Date(e);return Number.isNaN(t.getTime())?null:t}function lt(){let e=Number(document.getElementById(`admin-dashboard-period`)?.value||30),t=document.getElementById(`admin-dashboard-field`)?.value||`all`,n=new Date,r=new Date(n);r.setDate(r.getDate()-e+1),r.setHours(0,0,0,0);let i=K(r),a=K(n);return{proposals:W.proposals.filter(e=>{let n=q(e.createdAt),r=n&&K(n)>=i&&K(n)<=a,o=t===`all`||(e.bidang||e.category||`Tanpa bidang`)===t;return r&&o}),visits:W.visits.filter(e=>e.date>=i&&e.date<=a),period:e,field:t,start:r,now:n}}function ut(){let{proposals:e,visits:t,period:n,field:r,start:i,now:a}=lt(),o=[[`Proposal masuk`,`non-draft`,`cyan`],[`Menunggu verifikasi`,`Submitted`,`indigo`],[`Perlu revisi`,`Perlu Revisi`,`amber`],[`Lolos`,`Approved`,`emerald`],[`Ditolak`,`Rejected`,`rose`]],s={cyan:`border-cyan-400/15 text-cyan-300`,indigo:`border-indigo-400/15 text-indigo-300`,amber:`border-amber-400/15 text-amber-300`,emerald:`border-emerald-400/15 text-emerald-300`,rose:`border-rose-400/15 text-rose-300`},c=Object.fromEntries(o.map(([,t])=>[t,t===`non-draft`?e.filter(e=>e.status!==`Draft`).length:e.filter(e=>e.status===t).length])),l=document.getElementById(`admin-status-summary`);l&&(l.innerHTML=o.map(([e,t,n])=>`
    <article class="glass-card rounded-2xl p-4 border ${s[n]}">
      <p class="text-xs text-slate-400 font-semibold">${e}</p>
      <strong class="font-display text-2xl ${s[n].split(` `).at(-1)}">${c[t]}</strong>
    </article>`).join(``));let u=new Map;t.forEach(e=>u.set(e.date,(u.get(e.date)||0)+1));let d=K(a),f=document.getElementById(`admin-visitors-value`);f&&(f.textContent=W.visitsAvailable?String(u.get(d)||0):`—`);let p=[];for(let e=new Date(i);e<=a;e.setDate(e.getDate()+1))p.push(K(e));let m=document.getElementById(`admin-visitors-chart`);m&&(W.visitsAvailable?dt(m,p.slice(-14).map(e=>({label:e.slice(5),value:u.get(e)||0})),`cyan`):m.innerHTML=`<p class="text-xs text-amber-300">Data pengunjung belum tersedia. Periksa izin koleksi analitik di Firestore.</p>`);let h=new Map;e.forEach(e=>{let t=q(e.createdAt);if(!t)return;let n=K(t);h.set(n,(h.get(n)||0)+1)});let g=document.getElementById(`admin-registration-chart`),_=document.getElementById(`admin-registration-chart-caption`);if(n<=30)_&&(_.textContent=`Jumlah proposal per hari`),g&&dt(g,p.map(e=>({label:e.slice(5),value:h.get(e)||0})),`indigo`);else{_&&(_.textContent=`Jumlah proposal per minggu`);let e=[];for(let t=0;t<p.length;t+=7){let n=p.slice(t,t+7);e.push({label:`Mgg ${n[0].slice(5)}`,value:n.reduce((e,t)=>e+(h.get(t)||0),0)})}g&&dt(g,e,`indigo`)}let v=new Map;e.forEach(e=>{let t=e.bidang||e.category||`Tanpa bidang`;v.set(t,(v.get(t)||0)+1)});let y=W.bidang.map(e=>e.nama).filter(Boolean),b=[...new Set([...y,...v.keys()])].map(e=>({label:e,value:v.get(e)||0})),x=document.getElementById(`admin-bidang-chart`);x&&dt(x,b,`violet`,!0);let S=document.getElementById(`admin-recent-activity`),C=[...e].sort((e,t)=>(q(t.updatedAt||t.createdAt)?.getTime()||0)-(q(e.updatedAt||e.createdAt)?.getTime()||0)).slice(0,6);S&&(S.innerHTML=C.length?C.map(e=>{let t=q(e.updatedAt||e.createdAt),n=e.updatedAt&&e.updatedAt!==e.createdAt?`Status: ${e.status||`diperbarui`}`:`Proposal diajukan`;return`<button type="button" data-admin-proposal="${G(e.id)}" class="w-full text-left flex items-start justify-between gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"><span class="min-w-0"><strong class="block text-sm text-white truncate">${G(e.title||e.judul_inovasi||`Tanpa judul`)}</strong><span class="text-xs text-slate-400">${G(n)} · ${G(e.bidang||`Tanpa bidang`)}</span></span><time class="shrink-0 text-[10px] text-slate-500">${t?t.toLocaleDateString(`id-ID`,{day:`numeric`,month:`short`}):`-`}</time></button>`}).join(``):`<p class="text-sm text-slate-400">Belum ada aktivitas pada periode ini.</p>`);let w=K(a),T=e.filter(e=>{let t=e.revisionNotes?.deadline;return e.status===`Submitted`||e.status===`Perlu Revisi`&&t&&t<w}).sort((e,t)=>(q(e.createdAt)?.getTime()||0)-(q(t.createdAt)?.getTime()||0)).slice(0,6),E=document.getElementById(`admin-action-queue`);E&&(E.innerHTML=T.length?T.map(e=>{let t=q(e.createdAt),n=t?Math.max(0,Math.floor((a-t)/864e5)):0,r=e.status===`Submitted`?`Menunggu verifikasi · ${n} hari`:`Revisi melewati tenggat ${e.revisionNotes.deadline}`;return`<button type="button" data-admin-proposal="${G(e.id)}" class="w-full text-left p-3 rounded-xl border border-amber-400/15 bg-amber-400/5 hover:bg-amber-400/10"><strong class="block text-sm text-white truncate">${G(e.title||e.judul_inovasi||`Tanpa judul`)}</strong><span class="text-xs text-amber-300">${G(r)}</span></button>`}).join(``):`<p class="text-sm text-slate-400">Tidak ada proposal yang perlu ditindaklanjuti.</p>`);let D=e.filter(e=>{let t=e.proposalContent||{},n=e=>String(e||``).replace(/<[^>]*>/g,``).replace(/&nbsp;|&#160;/gi,``).trim().length>0,r=!n(e.title)||!n(e.bidang)||!n(t.abstrak)||!e.teamPhotoUrl||!e.identityDocUrl||!e.originalityDocUrl||!e.productPhotosUrls?.length||!e.activityPhotosUrls?.length;return e.status!==`Draft`&&r}),O=document.getElementById(`admin-data-quality`);O&&(O.innerHTML=D.length?`<p class="text-2xl font-bold text-amber-300">${D.length}</p><p class="text-sm text-slate-400">proposal terkirim terindikasi belum lengkap atau berkas wajibnya belum tercatat.</p>`:`<p class="text-sm text-emerald-300">Tidak ditemukan proposal terkirim dengan data wajib yang kosong.</p>`);let k=document.getElementById(`admin-dashboard-filter-caption`);k&&(k.textContent=`${e.length} proposal · ${W.visitsAvailable?`${t.length} catatan pengunjung unik harian`:`data pengunjung belum tersedia`} dalam ${n} hari${r===`all`?``:` · ${r}`}`)}function dt(e,t,n,r=!1){if(!t.length){e.innerHTML=`<p class="text-xs text-slate-500">Belum ada data untuk ditampilkan.</p>`;return}let i=Math.max(1,...t.map(e=>e.value)),a={indigo:`bg-indigo-400`,cyan:`bg-cyan-400`,violet:`bg-violet-400`},o=t.reduce((e,t)=>e+t.value,0);e.innerHTML=t.map(({label:e,value:t})=>{let s=r?`${t} · ${o?Math.round(t/o*100):0}%`:t;return`<div class="grid grid-cols-[minmax(4rem,6rem)_1fr_auto] items-center gap-2 text-xs"><span class="truncate text-slate-400" title="${G(e)}">${G(e)}</span><span class="h-2.5 rounded-full bg-white/5 overflow-hidden"><span class="block h-full rounded-full ${a[n]||a.indigo}" style="width:${Math.max(t?5:0,t/i*100)}%"></span></span><strong class="text-right text-slate-300">${s}</strong></div>`}).join(``)}async function ft(){let[e,t,n,r]=await Promise.all([g(),l(),re(),i()]),a=new Date,s=new Date(a);s.setDate(s.getDate()-89);let c=[],u=!0;try{c=await o(K(s),K(a))}catch(e){u=!1,console.warn(`Data pengunjung harian belum dapat dibaca:`,e.message)}W={proposals:e,bidang:r,visits:c,visitsAvailable:u},document.getElementById(`admin-dashboard-period`);let d=document.getElementById(`admin-dashboard-field`);d&&d.options.length<=1&&(d.innerHTML=`<option value="all">Semua bidang</option>`+r.map(e=>`<option value="${G(e.nama)}">${G(e.nama)}</option>`).join(``));let f=document.getElementById(`panel-admin-stats`);f&&f!==ct&&(f.addEventListener(`change`,e=>{(e.target?.id===`admin-dashboard-period`||e.target?.id===`admin-dashboard-field`)&&ut()}),f.addEventListener(`click`,e=>{let t=e.target.closest(`[data-admin-proposal]`);if(!t)return;let n=W.proposals.find(e=>e.id===t.dataset.adminProposal);n&&Ke(n)}),ct=f);let p=e.length,m=t.length,h=t.filter(e=>e.role===`juri`).length,_=new Set(n.map(e=>e.proposalId)).size,v=document.getElementById(`admin-stat-proposals`),y=document.getElementById(`admin-stat-users`),b=document.getElementById(`admin-stat-juries`),x=document.getElementById(`admin-stat-scored`);v&&(v.textContent=p),y&&(y.textContent=m),b&&(b.textContent=h),x&&(x.textContent=_);let S={};n.forEach(e=>{S[e.proposalId]||(S[e.proposalId]=[]),S[e.proposalId].push(e)});let C=0,w=0,T=0,E=0;e.forEach(e=>{let t=S[e.id];if(t&&t.length>0){let n=t.map(e=>e.average),r=n.reduce((e,t)=>e+t,0)/n.length;(e.kategoriPengusul||`Pelajar`).trim().toLowerCase()===`umum`?(T+=r,E++):(C+=r,w++)}});let D=w>0?C/w:0,O=E>0?T/E:0,k=document.getElementById(`admin-avg-pelajar`),A=document.getElementById(`admin-count-pelajar`),j=document.getElementById(`admin-avg-umum`),M=document.getElementById(`admin-count-umum`);k&&(k.textContent=D.toFixed(2)),A&&(A.textContent=`${w} proposal`),j&&(j.textContent=O.toFixed(2)),M&&(M.textContent=`${E} proposal`),ut()}function pt(e=null){let t=document.getElementById(`modal-admin-user`);if(!t)return;let n=document.getElementById(`admin-user-uid`),r=document.getElementById(`user-name`),i=document.getElementById(`user-email`),a=document.getElementById(`user-role`),o=document.getElementById(`user-password-container`),s=document.getElementById(`modal-user-title`);e?(n&&(n.value=e.uid),r&&(r.value=e.fullName||``),i&&(i.value=e.email||``),a&&(a.value=e.role||`peserta`),o&&o.classList.add(`hidden`),s&&(s.textContent=`Edit Data User`)):(n&&(n.value=``),document.getElementById(`form-admin-user`)?.reset(),a&&(a.value=`peserta`),o&&o.classList.remove(`hidden`),s&&(s.textContent=`Tambah User Baru`)),t.showModal()}var mt=[];function ht(){let e=document.querySelectorAll(`#panel-admin-users .user-tab-filter`);e.forEach(t=>{t.dataset.bound!==`true`&&(t.dataset.bound=`true`,t.addEventListener(`click`,async()=>{e.forEach(e=>{e.className=`user-tab-filter px-4 py-2 text-sm font-semibold rounded-lg hover:bg-white/5 border border-transparent text-slate-400 transition-all`}),t.className=`user-tab-filter px-4 py-2 text-sm font-semibold rounded-lg bg-white/5 border border-white/10 text-white transition-all`,R.activeUserFilter=t.getAttribute(`data-user-filter`)||`all`,_t(mt.length>0?mt:await l(),R.activeUserFilter)}))})}async function gt(){ht();let e=await l();mt=e,_t(e,R.activeUserFilter)}function _t(e,t=`all`){let n=document.getElementById(`table-admin-users-body`);n&&(n.innerHTML=``,(t===`all`?e:e.filter(e=>(e.role||`peserta`).trim().toLowerCase()===t.trim().toLowerCase())).forEach(e=>{let t=e.createdAt?new Date(e.createdAt).toLocaleDateString(`id-ID`):`-`,r=`bg-indigo-500/10 text-indigo-400 border border-indigo-500/20`;e.role===`admin`&&(r=`bg-rose-500/10 text-rose-400 border border-rose-500/20`),e.role===`juri`&&(r=`bg-cyan-500/10 text-cyan-400 border border-cyan-500/20`);let i=document.createElement(`tr`);i.className=`hover:bg-white/5 transition-colors border-b border-white/5`,i.innerHTML=`
      <td class="px-6 py-4 font-semibold text-white">${e.fullName||e.email.split(`@`)[0]}</td>
      <td class="px-6 py-4 font-mono text-xs">${e.email}</td>
      <td class="px-6 py-4">
        <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${r}">
          ${e.role}
        </span>
      </td>
      <td class="px-6 py-4 font-mono text-xs text-slate-500">${t}</td>
      <td class="px-6 py-4 text-right text-xs">
        <div class="flex items-center justify-end gap-2">
          <button class="btn-edit-user p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors" title="Edit User">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          ${R.currentUser&&R.currentUser.uid!==e.uid?`
            <button class="btn-delete-user p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors" title="Hapus User">
              <i data-lucide="trash-2" class="w-4 h-4"></i>
            </button>
          `:`<span class="text-slate-500 font-medium">Akun Anda</span>`}
        </div>
      </td>
    `;let a=i.querySelector(`.btn-edit-user`);a&&a.addEventListener(`click`,()=>pt(e));let o=i.querySelector(`.btn-delete-user`);o&&o.addEventListener(`click`,async()=>{if(confirm(`Apakah Anda yakin ingin menghapus akun ${e.fullName||e.email}?`)){P(`Menghapus user...`);try{await ie(e.uid),O(`Akun user berhasil dihapus.`,`success`),await gt()}catch(e){O(A(e),`error`)}finally{N()}}}),n.appendChild(i)}),S())}async function vt(){yt(await i())}function yt(e){let t=document.getElementById(`table-admin-bidang-body`),n=document.getElementById(`table-admin-bidang-empty`);t&&(t.innerHTML=``,e.length===0?(t.classList.add(`hidden`),n&&n.classList.remove(`hidden`)):(n&&n.classList.add(`hidden`),t.classList.remove(`hidden`),e.forEach(e=>{let n=document.createElement(`tr`);n.className=`hover:bg-white/5 transition-colors border-b border-white/5`,n.innerHTML=`
      <td class="px-6 py-4 font-mono text-xs text-indigo-400 font-bold">${e.id}</td>
      <td class="px-6 py-4 font-semibold text-white">${e.nama}</td>
      <td class="px-6 py-4 text-right text-xs">
        <div class="flex items-center justify-end gap-2">
          <button class="btn-edit-bidang p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors" title="Edit Bidang">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button class="btn-delete-bidang p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors" title="Hapus Bidang">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    `,n.querySelector(`.btn-edit-bidang`)?.addEventListener(`click`,()=>bt(e)),n.querySelector(`.btn-delete-bidang`)?.addEventListener(`click`,async()=>{if(confirm(`Apakah Anda yakin ingin menghapus bidang lomba ${e.nama}?`)){P(`Menghapus bidang...`);try{await k(e.id),O(`Bidang lomba berhasil dihapus.`,`success`),await vt()}catch(e){O(A(e),`error`)}finally{N()}}}),t.appendChild(n)}),S()))}function bt(e=null){let t=document.getElementById(`modal-admin-bidang`);if(!t)return;let n=document.getElementById(`admin-bidang-id`),r=document.getElementById(`bidang-name`),i=document.getElementById(`modal-bidang-title`);e?(n&&(n.value=e.id),r&&(r.value=e.nama),i&&(i.textContent=`Edit Bidang Lomba`)):(n&&(n.value=``),document.getElementById(`form-admin-bidang`)?.reset(),i&&(i.textContent=`Tambah Bidang Lomba`)),t.showModal()}async function xt(){St(await u())}function St(e){let t=document.getElementById(`table-admin-timeline-body`),n=document.getElementById(`table-admin-timeline-empty`);if(!t)return;if(t.innerHTML=``,e.length===0){t.classList.add(`hidden`),n&&n.classList.remove(`hidden`);return}n&&n.classList.add(`hidden`),t.classList.remove(`hidden`);let r={indigo:`bg-indigo-500/10 text-indigo-400 border-indigo-500/20`,cyan:`bg-cyan-500/10 text-cyan-400 border-cyan-500/20`,purple:`bg-purple-500/10 text-purple-400 border-purple-500/20`,emerald:`bg-emerald-500/10 text-emerald-400 border-emerald-500/20`,amber:`bg-amber-500/10 text-amber-400 border-amber-500/20`,rose:`bg-rose-500/10 text-rose-400 border-rose-500/20`,sky:`bg-sky-500/10 text-sky-400 border-sky-500/20`};e.forEach(e=>{let n=r[e.warna]||r.indigo,i=document.createElement(`tr`);i.className=`hover:bg-white/5 transition-colors border-b border-white/5`,i.innerHTML=`
      <td class="px-6 py-4 text-center font-bold font-mono text-white">
        <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/5 border border-white/10 text-xs">
          ${e.urutan||1}
        </span>
      </td>
      <td class="px-6 py-4 font-mono text-xs text-indigo-300 font-semibold">${e.tanggal||`-`}</td>
      <td class="px-6 py-4 font-bold text-white">${e.judul||`-`}</td>
      <td class="px-6 py-4 text-xs text-slate-400 max-w-xs truncate" title="${e.deskripsi||``}">${e.deskripsi||`-`}</td>
      <td class="px-6 py-4 text-center">
        <span class="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase border ${n}">
          ${e.warna||`indigo`}
        </span>
      </td>
      <td class="px-6 py-4 text-right text-xs">
        <div class="flex items-center justify-end gap-2">
          <button class="btn-edit-timeline p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors" title="Edit Tahapan">
            <i data-lucide="edit-3" class="w-4 h-4"></i>
          </button>
          <button class="btn-delete-timeline p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors" title="Hapus Tahapan">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    `,i.querySelector(`.btn-edit-timeline`)?.addEventListener(`click`,()=>Ct(e)),i.querySelector(`.btn-delete-timeline`)?.addEventListener(`click`,async()=>{if(confirm(`Apakah Anda yakin ingin menghapus tahapan timeline "${e.judul}"?`)){P(`Menghapus tahapan timeline...`);try{await ne(e.id),O(`Tahapan timeline berhasil dihapus.`,`success`),await xt(),ze()}catch(e){O(A(e),`error`)}finally{N()}}}),t.appendChild(i)}),S()}function Ct(e=null){let t=document.getElementById(`modal-admin-timeline`);if(!t)return;let n=(e,t)=>{let n=document.getElementById(e);n&&(n.value=t??``)};if(e){n(`admin-timeline-id`,e.id),n(`admin-timeline-urutan`,e.urutan||1),n(`admin-timeline-warna`,e.warna||`indigo`),n(`admin-timeline-tanggal`,e.tanggal||``),n(`admin-timeline-judul`,e.judul||``),n(`admin-timeline-deskripsi`,e.deskripsi||``);let t=document.getElementById(`modal-timeline-title`);t&&(t.textContent=`Edit Tahapan Timeline`)}else{n(`admin-timeline-id`,``),document.getElementById(`form-admin-timeline`)?.reset(),n(`admin-timeline-urutan`,1),n(`admin-timeline-warna`,`indigo`);let e=document.getElementById(`modal-timeline-title`);e&&(e.textContent=`Tambah Tahapan Timeline`)}t.showModal()}function wt(e){let t=document.getElementById(`modal-admin-revision`);if(!t||!e)return;let n=document.getElementById(`revision-proposal-id`),r=document.getElementById(`revision-proposal-title`),i=document.getElementById(`revision-proposal-author`),a=document.getElementById(`revision-deadline`),o=document.getElementById(`revision-note-general`),s=document.getElementById(`revision-note-dokumen`),c=document.getElementById(`revision-note-substansi`),l=document.getElementById(`revision-note-kuesioner`);n&&(n.value=e.id),r&&(r.textContent=e.title||`Tanpa Judul`),i&&(i.textContent=`${e.fullName||`-`} (${e.authorEmail||`-`})`);let u=e.revisionNotes||{};if(a){if(u.deadline)a.value=u.deadline;else{let e=new Date;e.setDate(e.getDate()+7),a.value=e.toISOString().split(`T`)[0]}}o&&(o.value=u.catatanUmum||``),s&&(s.value=u.catatanDokumen||``),c&&(c.value=u.catatanSubstansi||``),l&&(l.value=u.catatanKuesioner||``),t.showModal(),S()}var Tt=[];function Et(){let e=document.querySelectorAll(`#panel-admin-proposals .tab-afilter`);e.forEach(t=>{t.dataset.bound!==`true`&&(t.dataset.bound=`true`,t.addEventListener(`click`,async()=>{e.forEach(e=>{e.className=`tab-afilter px-4 py-2 text-sm font-semibold rounded-lg hover:bg-white/5 border border-transparent text-slate-400 transition-all whitespace-nowrap`}),t.className=`tab-afilter px-4 py-2 text-sm font-semibold rounded-lg bg-white/5 border border-white/10 text-white transition-all whitespace-nowrap`;let n=t.getAttribute(`data-afilter`)||`all`;Dt(Tt.length>0?Tt:await g(),n)}))})}async function J(){Et();let e=await g();Tt=e,Dt(e,document.querySelector(`#panel-admin-proposals .tab-afilter.bg-white\\/5`)?.getAttribute(`data-afilter`)||`all`)}function Dt(e,t=`all`){let n=document.getElementById(`table-admin-proposals-body`),r=document.getElementById(`table-admin-proposals-empty`);if(!n)return;n.innerHTML=``;let i=t===`all`?e:e.filter(e=>e.status===t);i.length===0?(n.classList.add(`hidden`),r&&r.classList.remove(`hidden`)):(r&&r.classList.add(`hidden`),n.classList.remove(`hidden`),i.forEach(e=>{let t=document.createElement(`tr`);t.className=`hover:bg-white/5 transition-colors border-b border-white/5`;let r=`bg-indigo-500/10 text-indigo-400 border border-indigo-500/20`;e.status===`Draft`&&(r=`bg-slate-500/10 text-slate-400 border border-slate-500/20`),e.status===`Perlu Revisi`&&(r=`bg-amber-500/15 text-amber-300 border border-amber-500/30`),e.status===`Approved`&&(r=`bg-emerald-500/10 text-emerald-400 border border-emerald-500/20`),e.status===`Rejected`&&(r=`bg-red-500/10 text-red-400 border border-red-500/20`),t.innerHTML=`
      <td class="px-6 py-4 font-semibold text-white truncate max-w-xs">${e.title}</td>
      <td class="px-6 py-4">${e.fullName||e.authorEmail}</td>
      <td class="px-6 py-4">${e.bidang||e.category||`-`}</td>
      <td class="px-6 py-4">
        <span class="inline-flex items-center px-2 py-0.5 rounded text-xs font-mono font-bold ${r}">
          ${e.status}
        </span>
      </td>
      <td class="px-6 py-4 text-right text-xs">
        <div class="flex items-center justify-end gap-2">
          <button class="btn-view-admin p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors" title="Lihat Detail">
            <i data-lucide="eye" class="w-4 h-4"></i>
          </button>
          <button class="btn-print-admin p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors" title="Cetak Proposal">
            <i data-lucide="printer" class="w-4 h-4"></i>
          </button>
          ${e.status===`Submitted`?`
            <button class="btn-approve-admin px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-all flex items-center gap-1">
              <i data-lucide="check" class="w-3.5 h-3.5"></i> Approve
            </button>
            <button class="btn-reject-admin px-2.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold transition-all flex items-center gap-1">
              <i data-lucide="x" class="w-3.5 h-3.5"></i> Reject
            </button>
          `:``}
          ${e.status===`Submitted`||e.status===`Approved`||e.status===`Perlu Revisi`?`
            <button class="btn-revision-admin px-2.5 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/30 font-bold transition-all flex items-center gap-1" title="Catatan & Batas Waktu Revisi">
              <i data-lucide="file-edit" class="w-3.5 h-3.5"></i> Revisi
            </button>
          `:``}
          <button class="btn-edit-admin p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors" title="Edit Proposal">
            <i data-lucide="edit" class="w-4 h-4"></i>
          </button>
          <button class="btn-delete-admin p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors" title="Hapus Proposal">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      </td>
    `,t.querySelector(`.btn-revision-admin`)?.addEventListener(`click`,()=>wt(e)),t.querySelector(`.btn-view-admin`)?.addEventListener(`click`,()=>Ke(e)),t.querySelector(`.btn-print-admin`)?.addEventListener(`click`,()=>Je(e));let i=t.querySelector(`.btn-approve-admin`);i&&i.addEventListener(`click`,async()=>{if(confirm(`Setujui proposal "${e.title}" untuk diteruskan ke dewan juri?`)){P(`Menyetujui proposal...`);try{await C(e.id,`Approved`),O(`Proposal disetujui.`,`success`),await J()}catch(e){O(A(e),`error`)}finally{N()}}});let a=t.querySelector(`.btn-reject-admin`);a&&a.addEventListener(`click`,async()=>{if(confirm(`Tolak proposal "${e.title}"?`)){P(`Menolak proposal...`);try{await C(e.id,`Rejected`),O(`Proposal ditolak.`,`warning`),await J()}catch(e){O(A(e),`error`)}finally{N()}}}),t.querySelector(`.btn-edit-admin`)?.addEventListener(`click`,()=>De(e)),t.querySelector(`.btn-delete-admin`)?.addEventListener(`click`,async()=>{if(confirm(`Apakah Anda yakin ingin menghapus proposal "${e.title}" secara permanen?`)){P(`Menghapus proposal...`);try{await x(e.id),O(`Proposal berhasil dihapus.`,`success`),await J()}catch(e){O(A(e),`error`)}finally{N()}}}),n.appendChild(t)}),S())}async function Ot(){let[e,t]=await Promise.all([g(),re()]);kt(e,t);let n={};t.forEach(e=>{n[e.proposalId]||(n[e.proposalId]=[]),n[e.proposalId].push(e)});let r=0,i=0,a=0,o=0;e.forEach(e=>{let t=n[e.id];if(t&&t.length>0){let n=t.map(e=>e.average),s=n.reduce((e,t)=>e+t,0)/n.length;(e.kategoriPengusul||`Pelajar`).trim().toLowerCase()===`umum`?(a+=s,o++):(r+=s,i++)}});let s=i>0?r/i:0,c=o>0?a/o:0,l=document.getElementById(`admin-eval-avg-pelajar`),u=document.getElementById(`admin-eval-count-pelajar`),d=document.getElementById(`admin-eval-avg-umum`),f=document.getElementById(`admin-eval-count-umum`);l&&(l.textContent=s.toFixed(2)),u&&(u.textContent=`${i} Proposal`),d&&(d.textContent=c.toFixed(2)),f&&(f.textContent=`${o} Proposal`)}function kt(e,t){let n=document.getElementById(`table-admin-penilaian-body`),r=document.getElementById(`table-admin-penilaian-empty`);if(!n)return;n.innerHTML=``;let i={};t.forEach(e=>{i[e.proposalId]||(i[e.proposalId]=[]),i[e.proposalId].push(e)});let a=e.filter(e=>i[e.id]&&i[e.id].length>0);a.length===0?(n.classList.add(`hidden`),r&&r.classList.remove(`hidden`)):(r&&r.classList.add(`hidden`),n.classList.remove(`hidden`),a.forEach(e=>{let t=i[e.id],r=t.map(e=>e.average),a=r.reduce((e,t)=>e+t,0)/r.length,o=document.createElement(`tr`);o.className=`hover:bg-white/5 transition-colors border-b border-white/5`,o.innerHTML=`
      <td class="px-6 py-4 font-semibold text-white truncate max-w-xs">${e.title}</td>
      <td class="px-6 py-4">${e.fullName||e.authorEmail}</td>
      <td class="px-6 py-4 font-mono font-bold text-indigo-400 text-base">${a.toFixed(2)}</td>
      <td class="px-6 py-4 text-right text-xs">
        <div class="flex items-center justify-end gap-2">
          <button class="btn-show-juri-eval px-3 py-1.5 rounded-lg bg-indigo-600/10 hover:bg-indigo-600/25 border border-indigo-500/20 text-indigo-400 hover:text-white transition-all text-[11px] font-bold" title="Tampilkan Evaluasi Juri">
            Tampilkan Evaluasi Juri
          </button>
          <button class="btn-view-eval p-1.5 rounded-lg bg-white/5 text-slate-400 hover:text-white transition-colors" title="Lihat Detail Proposal">
            <i data-lucide="eye" class="w-4.5 h-4.5"></i>
          </button>
        </div>
      </td>
    `,o.querySelector(`.btn-show-juri-eval`)?.addEventListener(`click`,()=>At(e,t)),o.querySelector(`.btn-view-eval`)?.addEventListener(`click`,()=>Ke(e)),n.appendChild(o)}),S())}function At(e,t){let n=document.getElementById(`modal-admin-juri-evaluations`),r=document.getElementById(`eval-modal-subtitle`),i=document.getElementById(`eval-modal-content`);n&&r&&i&&(r.textContent=e.title,i.innerHTML=t.map(e=>`
    <div class="bg-white/5 border border-white/5 rounded-2xl p-5 space-y-4">
      <div class="flex justify-between items-center border-b border-white/5 pb-3">
        <div>
          <span class="text-[10px] text-slate-400 font-semibold uppercase block">Nama Juri</span>
          <strong class="text-sm text-white">${e.juriName}</strong>
        </div>
        <div class="text-right">
          <span class="text-[10px] text-slate-400 font-semibold uppercase block font-mono">Nilai Rata-rata</span>
          <strong class="text-base text-indigo-400 font-extrabold font-mono">${e.average.toFixed(2)}</strong>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
        <div class="bg-slate-900/50 p-2.5 rounded-xl border border-white/5">
          <span class="text-[9px] text-slate-500 uppercase block font-semibold font-mono">Orisinalitas</span>
          <strong class="text-sm text-slate-200">${e.scores?.orisinalitas||0}</strong>
        </div>
        <div class="bg-slate-900/50 p-2.5 rounded-xl border border-white/5">
          <span class="text-[9px] text-slate-500 uppercase block font-semibold font-mono">Penerapan</span>
          <strong class="text-sm text-slate-200">${e.scores?.penerapan||0}</strong>
        </div>
        <div class="bg-slate-900/50 p-2.5 rounded-xl border border-white/5">
          <span class="text-[9px] text-slate-500 uppercase block font-semibold font-mono">Manfaat</span>
          <strong class="text-sm text-slate-200">${e.scores?.manfaat||0}</strong>
        </div>
        <div class="bg-slate-900/50 p-2.5 rounded-xl border border-white/5">
          <span class="text-[9px] text-slate-500 uppercase block font-semibold font-mono">Keberlangsungan</span>
          <strong class="text-sm text-slate-200">${e.scores?.keberlangsungan||0}</strong>
        </div>
      </div>

      <div class="bg-slate-900/30 p-3.5 rounded-xl border border-white/5 text-xs text-slate-300">
        <span class="font-bold text-slate-400 block mb-1">Catatan Evaluasi:</span>
        <p class="italic leading-relaxed">"${e.comment||`Tidak ada catatan.`}"</p>
      </div>
    </div>
  `).join(``),S(),n.showModal())}async function jt(){let e=window.open(``,`_blank`);if(!e)O(`Gagal membuka jendela cetak. Pastikan pop-up diizinkan.`,`warning`);else{P(`Menyiapkan dokumen cetak...`);try{let[t,n,r]=await Promise.all([g(),re(),_(`juri`)]),i=new Map;r.forEach(e=>{i.set(e.uid,e.fullName||e.email||`Juri (${e.uid})`)}),n.forEach(e=>{i.has(e.juriId)||i.set(e.juriId,e.juriName||`Juri (${e.juriId})`)});let a=[];i.forEach((e,t)=>{a.push({uid:t,name:e})}),a.sort((e,t)=>e.name.localeCompare(t.name));let o={};n.forEach(e=>{o[e.proposalId]||(o[e.proposalId]=[]),o[e.proposalId].push(e)});let s=t.filter(e=>o[e.id]&&o[e.id].length>0).map(e=>{let t=o[e.id].map(e=>e.average),n=t.reduce((e,t)=>e+t,0)/t.length;return{...e,averageScore:n}}),c=s.filter(e=>(e.kategoriPengusul||`Pelajar`).trim().toLowerCase()===`pelajar`).sort((e,t)=>t.averageScore-e.averageScore),l=s.filter(e=>(e.kategoriPengusul||`Pelajar`).trim().toLowerCase()===`umum`).sort((e,t)=>t.averageScore-e.averageScore),u=e=>e.length===0?`<tr><td colspan="${5+a.length}" style="text-align: center; color: #64748b; padding: 15px;">Tidak ada data penilaian untuk kategori ini.</td></tr>`:e.map((e,t)=>{let n=o[e.id]||[],r=a.map(e=>{let t=n.find(t=>t.juriId===e.uid);return`<td style="text-align: center; font-family: monospace; font-size: 12px;">${t?t.average.toFixed(2):`-`}</td>`}).join(``);return`
              <tr>
                <td style="text-align: center; font-weight: bold;">${t+1}</td>
                <td style="font-weight: 600;">${e.title}</td>
                <td>${e.fullName||e.authorEmail}</td>
                <td>${e.bidang||`-`}</td>
                ${r}
                <td style="text-align: center; font-family: monospace; font-weight: bold; color: #4f46e5; font-size: 14px;">${e.averageScore.toFixed(2)}</td>
              </tr>
            `}).join(``),d=`
      <!DOCTYPE html>
      <html lang="id">
      <head>
        <meta charset="utf-8">
        <title>Rekapitulasi Hasil Penilaian Krenova 2027</title>
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
        <style>
          body {
            font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
            color: #1e293b;
            line-height: 1.6;
            margin: 40px;
            font-size: 13px;
            background-color: #fff;
          }
          h1 {
            font-size: 20px;
            margin-bottom: 5px;
            color: #0f172a;
            text-align: center;
            font-weight: 800;
            text-transform: uppercase;
          }
          .subtitle {
            text-align: center;
            color: #64748b;
            font-size: 12px;
            margin-bottom: 30px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          .section {
            margin-bottom: 35px;
            page-break-inside: avoid;
          }
          .section h2 {
            font-size: 13px;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 6px;
            color: #1e3a8a;
            margin-top: 0;
            margin-bottom: 12px;
            text-transform: uppercase;
            font-weight: 700;
            letter-spacing: 0.5px;
          }
          .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
            font-size: 12px;
          }
          .table th, .table td {
            border: 1px solid #e2e8f0;
            padding: 8px 12px;
            text-align: left;
          }
          .table th {
            background-color: #f8fafc;
            font-weight: 700;
            color: #475569;
            text-transform: uppercase;
            font-size: 10px;
            letter-spacing: 0.5px;
          }
          .print-header-actions {
            display: flex;
            justify-content: flex-end;
            margin-bottom: 25px;
            border-bottom: 1px solid #e2e8f0;
            padding-bottom: 15px;
          }
          .print-btn {
            background-color: #4f46e5;
            color: white;
            border: none;
            padding: 8px 16px;
            font-size: 12px;
            font-weight: 700;
            border-radius: 6px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .print-btn:hover {
            background-color: #4338ca;
          }
          @media print {
            body {
              margin: 20px;
            }
            .print-header-actions {
              display: none;
            }
          }
        </style>
      </head>
      <body>
        <div class="print-header-actions">
          <button class="print-btn" onclick="window.print()">
            <svg style="width: 16px; height: 16px; fill: currentColor;" viewBox="0 0 24 24"><path d="M19 8H5c-1.66 0-3 1.34-3 3v6h4v4h12v-4h4v-6c0-1.66-1.34-3-3-3zm-3 11H8v-5h8v5zm3-7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-1-9H6v4h12V3z"/></svg>
            Cetak Laporan
          </button>
        </div>

        <h1>Laporan Rekapitulasi Hasil Penilaian Proposal Krenova 2027</h1>
        <div class="subtitle">Diurutkan Berdasarkan Nilai Rata-rata Tertinggi per Kategori</div>

        <div class="section">
          <h2>Kategori: Pelajar</h2>
          <table class="table">
            <thead>
              <tr>
                <th style="width: 60px; text-align: center;">Peringkat</th>
                <th>Judul Proposal</th>
                <th>Inovator / Ketua Tim</th>
                <th>Bidang Lomba</th>
                ${a.map(e=>`<th style="text-align: center; font-size: 10px;">${e.name}</th>`).join(``)}
                <th style="width: 120px; text-align: center;">Nilai Rata-rata</th>
              </tr>
            </thead>
            <tbody>
              ${u(c)}
            </tbody>
          </table>
        </div>

        <div class="section">
          <h2>Kategori: Umum</h2>
          <table class="table">
            <thead>
              <tr>
                <th style="width: 60px; text-align: center;">Peringkat</th>
                <th>Judul Proposal</th>
                <th>Inovator / Ketua Tim</th>
                <th>Bidang Lomba</th>
                ${a.map(e=>`<th style="text-align: center; font-size: 10px;">${e.name}</th>`).join(``)}
                <th style="width: 120px; text-align: center;">Nilai Rata-rata</th>
              </tr>
            </thead>
            <tbody>
              ${u(l)}
            </tbody>
          </table>
        </div>
      </body>
      </html>
    `;e.document.write(d),e.document.close()}catch(t){console.error(`Gagal mencetak laporan rekapitulasi penilaian:`,t),O(`Gagal memproses data laporan.`,`error`),e.close()}finally{N()}}}async function Mt(){let e=document.getElementById(`admin-poll-total-votes`),t=document.getElementById(`admin-poll-pelajar-votes`),r=document.getElementById(`admin-poll-umum-votes`),i=document.getElementById(`admin-poll-pelajar-ratio`),a=document.getElementById(`admin-poll-umum-ratio`),o=document.getElementById(`table-admin-poll-pelajar`),s=document.getElementById(`table-admin-poll-umum`);if(o&&s){o.innerHTML=`<tr><td colspan="4" class="px-6 py-4 text-center text-slate-400">Memuat...</td></tr>`,s.innerHTML=`<tr><td colspan="4" class="px-6 py-4 text-center text-slate-400">Memuat...</td></tr>`;try{let c=await n(),l=await g(`juri`),u=c.length,d={},f={},p=0,m=0;c.forEach(e=>{e.pelajarProposalId&&(d[e.pelajarProposalId]=(d[e.pelajarProposalId]||0)+1,p++),e.umumProposalId&&(f[e.umumProposalId]=(f[e.umumProposalId]||0)+1,m++)}),e&&(e.textContent=u),t&&(t.textContent=p),r&&(r.textContent=m);let h=u>0?(p/u*100).toFixed(0):0,_=u>0?(m/u*100).toFixed(0):0;i&&(i.textContent=`${h}% dari total suara`),a&&(a.textContent=`${_}% dari total suara`);let v=l.filter(e=>(e.kategoriPengusul||`Pelajar`).trim().toLowerCase()===`pelajar`),y=l.filter(e=>(e.kategoriPengusul||`Pelajar`).trim().toLowerCase()===`umum`);v.forEach(e=>{e.pollVotes=d[e.id]||0}),y.forEach(e=>{e.pollVotes=f[e.id]||0}),v.sort((e,t)=>t.pollVotes-e.pollVotes),y.sort((e,t)=>t.pollVotes-e.pollVotes),v.length===0?o.innerHTML=`<tr><td colspan="4" class="px-6 py-4 text-center text-slate-500">Belum ada proposal pelajar yang disetujui.</td></tr>`:(o.innerHTML=``,v.forEach((e,t)=>{let n=p>0?e.pollVotes/p*100:0;o.appendChild(Nt(e,t+1,n,`purple`))})),y.length===0?s.innerHTML=`<tr><td colspan="4" class="px-6 py-4 text-center text-slate-500">Belum ada proposal umum yang disetujui.</td></tr>`:(s.innerHTML=``,y.forEach((e,t)=>{let n=m>0?e.pollVotes/m*100:0;s.appendChild(Nt(e,t+1,n,`cyan`))}))}catch(e){console.error(`Gagal memuat hasil polling admin:`,e),o.innerHTML=`<tr><td colspan="4" class="px-6 py-4 text-center text-rose-400">Gagal memuat data polling.</td></tr>`,s.innerHTML=`<tr><td colspan="4" class="px-6 py-4 text-center text-rose-400">Gagal memuat data polling.</td></tr>`}S()}}function Nt(e,t,n,r){let i=document.createElement(`tr`);i.className=`hover:bg-white/5 transition-colors border-b border-white/5`;let a=t;a=t===1?`<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-xs font-bold">🥇</span>`:t===2?`<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-400/20 text-slate-300 border border-slate-400/30 text-xs font-bold">🥈</span>`:t===3?`<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-700/20 text-amber-600 border border-amber-700/30 text-xs font-bold">🥉</span>`:`<span class="text-xs text-slate-400 font-mono font-bold">${t}</span>`;let o=r===`purple`?`bg-purple-500`:`bg-cyan-400`;return i.innerHTML=`
    <td class="px-4 py-4 text-center">${a}</td>
    <td class="px-4 py-4">
      <h4 class="font-display font-bold text-white text-sm truncate max-w-[200px]" title="${e.title||e.judul_inovasi}">${e.title||e.judul_inovasi}</h4>
      <p class="text-xs text-slate-500 mt-0.5">${e.fullName||e.nama_inovator||`Inovator`}</p>
    </td>
    <td class="px-4 py-4 text-right font-mono font-bold text-white">${e.pollVotes}</td>
    <td class="px-4 py-4">
      <div class="flex items-center justify-end gap-2">
        <div class="w-20 bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div class="h-full ${o} rounded-full" style="width: ${n}%"></div>
        </div>
        <span class="text-xs font-mono font-semibold text-slate-400 w-10 text-right">${n.toFixed(0)}%</span>
      </div>
    </td>
  `,i}function Pt(){ht(),Et();let e=document.getElementById(`form-admin-user`);e&&e.addEventListener(`submit`,async e=>{e.preventDefault();let t=document.getElementById(`admin-user-uid`)?.value,n=document.getElementById(`user-name`)?.value.trim(),r=document.getElementById(`user-email`)?.value.trim(),i=document.getElementById(`user-role`)?.value;P(`Menyimpan data user...`);try{if(t)await E(t,{fullName:n,email:r,role:i}),O(`User berhasil diperbarui.`,`success`);else{let e=`pre-`+Math.random().toString(36).substr(2,9);await E(e,{email:r,fullName:n,role:i}),O(`User baru berhasil didaftarkan.`,`success`)}document.getElementById(`modal-admin-user`)?.close(),await gt()}catch(e){O(A(e),`error`)}finally{N()}}),document.getElementById(`btn-close-user-modal`)?.addEventListener(`click`,()=>{document.getElementById(`modal-admin-user`)?.close()});let t=document.getElementById(`form-admin-revision`);t&&t.addEventListener(`submit`,async e=>{e.preventDefault();let t=document.getElementById(`revision-proposal-id`)?.value,n=document.getElementById(`revision-deadline`)?.value,r=document.getElementById(`revision-note-general`)?.value.trim(),i=document.getElementById(`revision-note-dokumen`)?.value.trim(),a=document.getElementById(`revision-note-substansi`)?.value.trim(),o=document.getElementById(`revision-note-kuesioner`)?.value.trim();if(!t||!r){O(`Proposal ID dan Catatan Umum wajib diisi.`,`warning`);return}let s={deadline:n||null,catatanUmum:r,catatanDokumen:i||null,catatanSubstansi:a||null,catatanKuesioner:o||null,requestedAt:new Date().toISOString(),requestedBy:R.currentUser?.fullName||R.currentUser?.email||`Admin`};P(`Menyimpan catatan revisi...`);try{await C(t,`Perlu Revisi`,s),O(`Status proposal berhasil diubah ke 'Perlu Revisi' dan catatan terkirim.`,`success`),document.getElementById(`modal-admin-revision`)?.close(),await J(),window.dispatchEvent(new CustomEvent(`krenova:proposalSaved`))}catch(e){O(A(e),`error`)}finally{N()}}),document.getElementById(`btn-close-revision-modal`)?.addEventListener(`click`,()=>{document.getElementById(`modal-admin-revision`)?.close()}),document.getElementById(`btn-cancel-revision-modal`)?.addEventListener(`click`,()=>{document.getElementById(`modal-admin-revision`)?.close()});let n=document.getElementById(`form-admin-bidang`);n&&n.addEventListener(`submit`,async e=>{e.preventDefault();let t=document.getElementById(`admin-bidang-id`)?.value,n=document.getElementById(`bidang-name`)?.value.trim();P(`Menyimpan bidang lomba...`);try{await y({id:t||null,nama:n}),O(`Bidang lomba berhasil disimpan.`,`success`),document.getElementById(`modal-admin-bidang`)?.close(),await vt()}catch(e){O(A(e),`error`)}finally{N()}});let r=document.getElementById(`form-admin-timeline`);r&&r.addEventListener(`submit`,async e=>{e.preventDefault();let t=document.getElementById(`admin-timeline-id`)?.value,n=document.getElementById(`admin-timeline-urutan`)?.value,r=document.getElementById(`admin-timeline-warna`)?.value,i=document.getElementById(`admin-timeline-tanggal`)?.value.trim(),a=document.getElementById(`admin-timeline-judul`)?.value.trim(),o=document.getElementById(`admin-timeline-deskripsi`)?.value.trim();P(`Menyimpan tahapan timeline...`);try{await te({id:t||null,urutan:n,warna:r,tanggal:i,judul:a,deskripsi:o}),O(`Tahapan timeline berhasil disimpan.`,`success`),document.getElementById(`modal-admin-timeline`)?.close(),await xt(),ze()}catch(e){O(A(e),`error`)}finally{N()}}),document.getElementById(`btn-close-timeline-modal`)?.addEventListener(`click`,()=>{document.getElementById(`modal-admin-timeline`)?.close()}),Ft()}function Ft(){let e=document.getElementById(`form-schedule-settings`);e&&!e.dataset.bound&&(e.dataset.bound=`true`,e.addEventListener(`submit`,async e=>{e.preventDefault();let t=document.getElementById(`schedule-entry-start`)?.value,n=document.getElementById(`schedule-entry-end`)?.value,r=document.getElementById(`schedule-eval-start`)?.value,i=document.getElementById(`schedule-eval-end`)?.value;if(!t||!n||!r||!i){O(`Lengkapi seluruh tanggal jadwal pelaksanaan lomba!`,`warning`);return}if(new Date(t)>new Date(n)){O(`Tanggal mulai entri proposal tidak boleh melewati batas akhir entri!`,`warning`);return}if(new Date(r)>new Date(i)){O(`Tanggal mulai penilaian juri tidak boleh melewati batas akhir penilaian!`,`warning`);return}P(`Menyimpan jadwal...`);let a=document.getElementById(`schedule-poll-active`)?.checked||!1,o=document.getElementById(`schedule-poll-start`)?.value||``,s=document.getElementById(`schedule-poll-end`)?.value||``;if(a&&(!o||!s))N(),O(`Lengkapi tanggal mulai dan batas akhir polling jika polling aktif!`,`warning`);else try{await j(`schedule`,{entry_start:t,entry_end:n,eval_start:r,eval_end:i,poll_active:a,poll_start:o,poll_end:s}),O(`Jadwal pelaksanaan berhasil disimpan.`,`success`),await Te()}catch(e){O(A(e),`error`)}finally{N()}}))}async function It(){Ft(),await Te()}async function Lt(){let e=document.getElementById(`admin-api-key-input`),t=document.getElementById(`admin-api-endpoint-url`),n=document.getElementById(`admin-curl-example`),r=document.getElementById(`btn-copy-admin-api-key`),i=document.getElementById(`btn-copy-admin-text`),a=document.getElementById(`btn-regen-admin-api-key`);try{let r=await(await fetch(`api/sync.php?action=get_info`)).json();if(r.success&&r.data){let i=r.data;e&&(e.value=i.api_key),t&&(t.textContent=i.endpoint_url),n&&(n.textContent=`curl -H "X-API-KEY: ${i.api_key}" "${i.endpoint_url}?status=Approved"`)}}catch(e){console.warn(`Gagal memuat info API:`,e)}try{let e=await g();e&&e.length>0&&fetch(`api/sync.php`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(e)}).catch(()=>{})}catch{}r&&!r.dataset.bound&&(r.dataset.bound=`true`,r.onclick=()=>{let t=e?e.value:``;t&&navigator.clipboard.writeText(t).then(()=>{O(`API Key berhasil disalin ke clipboard!`,`success`),i&&(i.textContent=`Tersalin!`,setTimeout(()=>{i.textContent=`Salin Key`},2500))})}),a&&!a.dataset.bound&&(a.dataset.bound=`true`,a.onclick=async()=>{if(confirm(`Peringatan: Membuat API Key baru akan memutus integrasi aplikasi lama yang menggunakan kunci saat ini. Lanjutkan?`)){P(`Membuat API Key baru...`);try{let e=await(await fetch(`api/sync.php?action=regenerate_key`,{method:`POST`})).json();e.success&&e.data?(O(`API Key baru berhasil dibuat!`,`success`),await Lt()):O(`Gagal membuat API Key baru.`,`error`)}catch(e){O(`Gagal meregenerasi API Key: `+e.message,`error`)}finally{N()}}})}var Rt=`all`,Y=null;function zt(){let e=document.getElementById(`btn-notifications-toggle`),t=document.getElementById(`dropdown-notifications`),n=document.getElementById(`btn-dropdown-mark-all`),r=document.getElementById(`link-open-all-notifications`),i=document.getElementById(`btn-peserta-mark-all-read`);e&&t&&(e.addEventListener(`click`,e=>{e.stopPropagation(),t.classList.toggle(`hidden`)}),document.addEventListener(`click`,n=>{!t.contains(n.target)&&!e.contains(n.target)&&t.classList.add(`hidden`)})),n&&n.addEventListener(`click`,async()=>{Y&&(await v(Y),await Vt(Y),O(`Semua notifikasi ditandai telah dibaca`,`info`))}),i&&i.addEventListener(`click`,async()=>{Y&&(await v(Y),await Ut(Y),O(`Semua notifikasi ditandai telah dibaca`,`info`))}),r&&r.addEventListener(`click`,e=>{e.preventDefault(),t?.classList.add(`hidden`);let n=document.querySelector(`[data-panel="panel-peserta-notifications"]`);n&&n.click()});let a=document.querySelectorAll(`[data-notif-filter]`);a.forEach(e=>{e.addEventListener(`click`,()=>{a.forEach(e=>{e.classList.remove(`bg-indigo-600`,`text-white`),e.classList.add(`text-slate-400`,`hover:text-white`)}),e.classList.add(`bg-indigo-600`,`text-white`),e.classList.remove(`text-slate-400`,`hover:text-white`),Rt=e.getAttribute(`data-notif-filter`),Y&&Wt()})}),window.addEventListener(`krenova:notificationsUpdated`,e=>{if(Y){Vt(Y);let e=document.getElementById(`panel-peserta-notifications`);e&&!e.classList.contains(`hidden`)&&Ut(Y)}})}async function Bt(e){if(e)try{let t=await s(`schedule`)||{},n=t.entry_end||t.reg_end||t.tahap_1_pengajuan_end;if(!n)return;let r=new Date(n),i=Math.ceil((r-new Date)/864e5);i>=0&&i<=3&&((await f(e)).some(e=>e.type===`deadline`&&e.metadata?.targetDate===n)||await M({userId:e,type:`deadline`,title:`Peringatan Batas Waktu Pengajuan`,message:i===0?`Hari ini adalah batas akhir penutupan pengajuan proposal KRENOVA 2027. Segera lengkapi dan kirim berkas Anda!`:`Batas akhir penutupan pengajuan proposal KRENOVA tersisa ${i} hari lagi (${r.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}). Segera pastikan kelengkapan berkas Anda.`,link:`#panel-peserta-history`,metadata:{targetDate:n,diffDays:i}}))}catch(e){console.warn(`Error checking upcoming deadlines:`,e)}}async function Vt(e){Y=e;let t=document.getElementById(`nav-notif-badge`),n=document.getElementById(`dropdown-notifications-list`);if(!e){t&&t.classList.add(`hidden`);return}await Bt(e);let r=await f(e),i=r.filter(e=>!e.isRead).length;t&&(i>0?(t.textContent=i>99?`99+`:i,t.classList.remove(`hidden`)):t.classList.add(`hidden`)),n&&(r.length===0?n.innerHTML=`
                <div class="p-6 text-center text-slate-400 text-xs">
                    <i data-lucide="bell-off" class="w-6 h-6 mx-auto mb-2 text-slate-500"></i>
                    Belum ada notifikasi baru
                </div>
            `:(n.innerHTML=r.slice(0,5).map(e=>Ht(e)).join(``),Gt(n)),S())}function Ht(e){let t=Kt(e.type),n=qt(e.createdAt);return`
        <div data-notif-id="${e.id}" data-link="${e.link||``}"
            class="notif-item p-3.5 border-b border-white/5 hover:bg-white/5 cursor-pointer transition-colors flex items-start gap-3 ${e.isRead?`opacity-70`:`bg-indigo-500/5`}">
            <div class="w-8 h-8 rounded-lg ${t.bgClass} ${t.borderClass} border flex items-center justify-center ${t.textClass} shrink-0 mt-0.5">
                <i data-lucide="${t.icon}" class="w-4 h-4"></i>
            </div>
            <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-1">
                    <h5 class="text-xs font-bold text-white truncate">${e.title}</h5>
                    ${e.isRead?``:`<span class="w-2 h-2 rounded-full bg-cyan-400 shrink-0"></span>`}
                </div>
                <p class="text-[11px] text-slate-300 line-clamp-2 mt-0.5 leading-snug">${e.message}</p>
                <span class="text-[10px] text-slate-500 block mt-1">${n}</span>
            </div>
        </div>
    `}async function Ut(e){Y=e,await Vt(e),await Wt()}async function Wt(){let e=document.getElementById(`peserta-notifications-list`),t=document.getElementById(`peserta-notif-unread-count`);if(!e||!Y)return;e.innerHTML=`
        <div class="p-8 text-center text-slate-400 text-xs">
            <div class="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-500 mb-2"></div>
            <p>Memuat notifikasi...</p>
        </div>
    `;let n=await f(Y),r=n.filter(e=>!e.isRead).length;t&&(t.textContent=`${r} Belum Dibaca`);let i=n;Rt===`unread`?i=n.filter(e=>!e.isRead):Rt===`action`&&(i=n.filter(e=>[`revision`,`deadline`,`presentation`].includes(e.type))),i.length===0?(e.innerHTML=`
            <div class="p-12 text-center rounded-2xl bg-white/5 border border-white/5">
                <div class="w-12 h-12 rounded-2xl bg-slate-800 text-slate-500 flex items-center justify-center mx-auto mb-3">
                    <i data-lucide="inbox" class="w-6 h-6"></i>
                </div>
                <h4 class="font-bold text-sm text-slate-300">Tidak ada notifikasi</h4>
                <p class="text-xs text-slate-500 mt-1">Anda sudah melihat seluruh pembaruan pada filter ini.</p>
            </div>
        `,S()):(e.innerHTML=i.map(e=>{let t=Kt(e.type),n=qt(e.createdAt);return`
            <div data-notif-id="${e.id}" data-link="${e.link||``}"
                class="notif-item p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${e.isRead?`bg-[#151c33]/50 border-white/5`:`bg-[#182142] border-indigo-500/30 shadow-lg shadow-indigo-950/40`}">
                <div class="flex items-start gap-3.5">
                    <div class="w-10 h-10 rounded-xl ${t.bgClass} ${t.borderClass} border flex items-center justify-center ${t.textClass} shrink-0 mt-0.5">
                        <i data-lucide="${t.icon}" class="w-5 h-5"></i>
                    </div>
                    <div>
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded-full ${t.badgeClass}">
                                ${t.label}
                            </span>
                            <span class="text-xs text-slate-500">• ${n}</span>
                            ${e.isRead?``:`<span class="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full border border-cyan-500/20">BARU</span>`}
                        </div>
                        <h4 class="font-bold text-sm text-white mt-1">${e.title}</h4>
                        <p class="text-xs text-slate-300 mt-1 leading-relaxed max-w-2xl">${e.message}</p>
                    </div>
                </div>

                <div class="flex items-center gap-2 self-end sm:self-center shrink-0">
                    ${e.link?`
                        <button type="button" class="btn-action-notif px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-colors flex items-center gap-1.5">
                            <span>Buka Tindak Lanjut</span>
                            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                        </button>
                    `:``}
                </div>
            </div>
        `}).join(``),Gt(e),S())}function Gt(e){e.querySelectorAll(`.notif-item`).forEach(e=>{e.addEventListener(`click`,async t=>{let n=e.getAttribute(`data-notif-id`),r=e.getAttribute(`data-link`);if(n&&await c(n),r&&r.startsWith(`#panel-`)){let e=r.substring(1),t=document.querySelector(`[data-panel="${e}"]`);t&&t.click()}})})}function Kt(e){switch(e){case`revision`:return{icon:`file-edit`,label:`Perlu Revisi`,bgClass:`bg-amber-500/15`,borderClass:`border-amber-500/30`,textClass:`text-amber-400`,badgeClass:`bg-amber-500/20 text-amber-300`};case`accepted`:return{icon:`check-circle-2`,label:`Lolos Tahap`,bgClass:`bg-emerald-500/15`,borderClass:`border-emerald-500/30`,textClass:`text-emerald-400`,badgeClass:`bg-emerald-500/20 text-emerald-300`};case`presentation`:return{icon:`calendar-check`,label:`Jadwal Presentasi`,bgClass:`bg-cyan-500/15`,borderClass:`border-cyan-500/30`,textClass:`text-cyan-400`,badgeClass:`bg-cyan-500/20 text-cyan-300`};case`certificate`:return{icon:`award`,label:`Sertifikat Terbit`,bgClass:`bg-amber-400/20`,borderClass:`border-amber-400/40`,textClass:`text-amber-300`,badgeClass:`bg-amber-500/20 text-amber-300`};case`deadline`:return{icon:`clock`,label:`Mendekati Batas Akhir`,bgClass:`bg-rose-500/15`,borderClass:`border-rose-500/30`,textClass:`text-rose-400`,badgeClass:`bg-rose-500/20 text-rose-300`};default:return{icon:`bell`,label:`Pemberitahuan`,bgClass:`bg-indigo-500/15`,borderClass:`border-indigo-500/30`,textClass:`text-indigo-400`,badgeClass:`bg-indigo-500/20 text-indigo-300`}}}function qt(e){if(!e)return`Baru saja`;let t=new Date(e),n=Math.floor((new Date-t)/1e3);if(n<60)return`Baru saja`;let r=Math.floor(n/60);if(r<60)return`${r} menit yang lalu`;let i=Math.floor(r/60);if(i<24)return`${i} jam yang lalu`;let a=Math.floor(i/24);return a<7?`${a} hari yang lalu`:t.toLocaleDateString(`id-ID`,{day:`numeric`,month:`short`,year:`numeric`})}var Jt=[],Yt=[];function Xt(){let e=document.getElementById(`form-update-monitoring`),n=document.getElementById(`btn-close-monitoring-modal`),r=document.getElementById(`btn-cancel-update-monitoring`),i=document.getElementById(`modal-update-monitoring`);n&&i&&n.addEventListener(`click`,()=>i.close()),r&&i&&r.addEventListener(`click`,()=>i.close()),e&&e.addEventListener(`submit`,async e=>{e.preventDefault();let n=document.getElementById(`btn-submit-monitoring`);n&&(n.disabled=!0,n.innerHTML=`<div class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div> Menyimpan...`);try{let e=document.getElementById(`monitor-proposal-id`).value,n=document.getElementById(`monitor-entry-id`).value||null,r=document.getElementById(`monitor-tahap`).value,a=parseInt(document.getElementById(`monitor-pengguna`).value,10)||0,o=document.getElementById(`monitor-mitra`).value.trim(),s=document.getElementById(`monitor-dampak`).value.trim(),c=document.getElementById(`monitor-kebutuhan`).value.trim(),l=document.getElementById(`monitor-link`).value.trim(),u=Jt.find(t=>t.id===e)||{},d={id:n,proposalId:e,userId:u.userId||u.authorId||``,inovatorName:u.authorName||u.ketuaNama||`Inovator`,proposalTitle:u.title||`Inovasi KRENOVA`,bidang:u.bidang||u.category||`Umum`,tahapPenerapan:r,jumlahPengguna:a,mitraKerjasama:o,dampakSosialEkonomi:s,kebutuhanPembinaan:c,linkDokumentasi:l};await t(d),O(`Perkembangan inovasi berhasil disimpan!`,`success`),i?.close(),u.userId&&await Zt(u.userId)}catch(e){console.error(`Error saving monitoring update:`,e),O(`Gagal menyimpan perkembangan inovasi`,`error`)}finally{n&&(n.disabled=!1,n.innerHTML=`<i data-lucide="save" class="w-4 h-4"></i><span>Simpan Perkembangan Inovasi</span>`,S())}});let a=document.getElementById(`modal-detail-monitoring`),o=document.getElementById(`btn-close-detail-monitoring`),s=document.getElementById(`btn-save-admin-monitoring`);o&&a&&o.addEventListener(`click`,()=>a.close()),s&&s.addEventListener(`click`,async()=>{let e=document.getElementById(`detail-monitor-id`).value;if(e){s.disabled=!0,s.innerHTML=`<div class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div> Menyimpan...`;try{let n=document.getElementById(`detail-monitor-status-pembinaan`).value,r=document.getElementById(`detail-monitor-catatan-admin`).value.trim();await t({id:e,statusPembinaan:n,catatanBapperida:r}),O(`Catatan pembinaan BAPPERIDA berhasil diperbarui!`,`success`),a?.close(),await $t()}catch(e){console.error(`Error saving admin monitoring notes:`,e),O(`Gagal memperbarui catatan pembinaan`,`error`)}finally{s.disabled=!1,s.innerHTML=`<i data-lucide="check-circle" class="w-4 h-4"></i><span>Simpan Catatan Pembinaan</span>`,S()}}});let c=document.getElementById(`input-search-monitoring`),l=document.getElementById(`filter-stage-monitoring`);c&&c.addEventListener(`input`,()=>en()),l&&l.addEventListener(`change`,()=>en())}async function Zt(e){let t=document.getElementById(`peserta-monitoring-proposals`),n=document.getElementById(`peserta-monitoring-history`);t&&(t.innerHTML=`
            <div class="p-6 text-center text-slate-400 text-xs col-span-full">
                <div class="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-cyan-500 mb-2"></div>
                <p>Memuat daftar inovasi Anda...</p>
            </div>
        `);try{let i=await r(e);Jt=i;let a=await D();if(t&&(i.length===0?t.innerHTML=`
                    <div class="p-8 text-center rounded-2xl bg-white/5 border border-white/5 col-span-full">
                        <i data-lucide="folder-x" class="w-8 h-8 mx-auto mb-2 text-slate-500"></i>
                        <h4 class="font-bold text-sm text-slate-300">Belum Ada Proposal Terdaftar</h4>
                        <p class="text-xs text-slate-500 mt-1">Daftarkan proposal Anda terlebih dahulu untuk memantau perkembangannya.</p>
                    </div>
                `:(t.innerHTML=i.map(e=>{let t=a.find(t=>t.proposalId===e.id),n=t?t.tahapPenerapan:`Belum dilaporkan`,r=t?`${t.jumlahPengguna} Pemanfaat`:`0 Pemanfaat`;return`
                        <div class="p-5 rounded-2xl bg-[#151c33] border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col justify-between">
                            <div>
                                <div class="flex items-center justify-between gap-2 mb-2">
                                    <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 px-2 py-0.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                                        ${e.bidang||e.category||`Inovasi`}
                                    </span>
                                    <span class="text-[10px] font-semibold text-slate-400">
                                        Status: <span class="text-white">${e.status||`Terkirim`}</span>
                                    </span>
                                </div>
                                <h4 class="font-bold text-sm text-white line-clamp-2">${e.title}</h4>
                                <p class="text-xs text-slate-400 mt-1 line-clamp-2">${e.abstrak||e.description||`-`}</p>

                                <div class="mt-4 pt-3 border-t border-white/5 grid grid-cols-2 gap-2 text-xs">
                                    <div>
                                        <span class="text-[10px] text-slate-500 block">Tahap Penerapan:</span>
                                        <span class="font-semibold text-amber-300 truncate block">${n}</span>
                                    </div>
                                    <div>
                                        <span class="text-[10px] text-slate-500 block">Dampak Pengguna:</span>
                                        <span class="font-semibold text-emerald-400 truncate block">${r}</span>
                                    </div>
                                </div>

                                ${t?.catatanBapperida?`
                                    <div class="mt-3 p-2.5 rounded-xl bg-indigo-950/40 border border-indigo-500/30 text-[11px]">
                                        <span class="font-bold text-indigo-300 block mb-0.5">Catatan BAPPERIDA:</span>
                                        <p class="text-slate-300 italic">${t.catatanBapperida}</p>
                                    </div>
                                `:``}
                            </div>

                            <div class="mt-4 pt-3 border-t border-white/5 flex items-center justify-end">
                                <button type="button" data-open-update-monitor="${e.id}"
                                    class="w-full btn-glow px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2">
                                    <i data-lucide="trending-up" class="w-4 h-4"></i>
                                    <span>${t?`Perbarui Laporan Penerapan`:`Laporkan Perkembangan Inovasi`}</span>
                                </button>
                            </div>
                        </div>
                    `}).join(``),t.querySelectorAll(`[data-open-update-monitor]`).forEach(e=>{e.addEventListener(`click`,()=>{Qt(e.getAttribute(`data-open-update-monitor`))})}))),n){let e=i.map(e=>e.id),t=a.filter(t=>e.includes(t.proposalId));n.innerHTML=t.length===0?`
                    <div class="p-6 text-center text-slate-400 text-xs">
                        Belum ada riwayat perkembangan yang dilaporkan. Klik tombol "Laporkan Perkembangan Inovasi" di atas.
                    </div>
                `:t.map(e=>`
                    <div class="p-4 rounded-xl bg-white/5 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                        <div>
                            <div class="flex items-center gap-2">
                                <span class="font-bold text-white">${e.proposalTitle}</span>
                                <span class="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold">
                                    ${e.tahapPenerapan}
                                </span>
                            </div>
                            <p class="text-slate-300 mt-1 max-w-xl">${e.dampakSosialEkonomi}</p>
                            <div class="text-[11px] text-slate-500 mt-1 flex gap-3 flex-wrap">
                                <span>👥 ${e.jumlahPengguna||0} Pemanfaat</span>
                                ${e.mitraKerjasama?`<span>🤝 Mitra: ${e.mitraKerjasama}</span>`:``}
                                <span>📅 Diperbarui: ${new Date(e.updatedAt||e.createdAt).toLocaleDateString(`id-ID`)}</span>
                            </div>
                        </div>

                        ${e.linkDokumentasi?`
                            <a href="${e.linkDokumentasi}" target="_blank" class="shrink-0 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-cyan-400 font-semibold flex items-center gap-1">
                                <i data-lucide="external-link" class="w-3.5 h-3.5"></i>
                                <span>Bukti Penerapan</span>
                            </a>
                        `:``}
                    </div>
                `).join(``)}S()}catch(e){console.error(`Error loading peserta monitoring:`,e)}}async function Qt(e){let t=document.getElementById(`modal-update-monitoring`),n=document.getElementById(`form-update-monitoring`);if(!t||!n)return;n.reset();let r=Jt.find(t=>t.id===e)||{},i=(await D(e))[0]||null;document.getElementById(`monitor-proposal-id`).value=e,document.getElementById(`monitor-entry-id`).value=i?i.id:``,document.getElementById(`monitor-proposal-bidang`).textContent=r.bidang||r.category||`Umum`,document.getElementById(`monitor-proposal-title`).textContent=r.title||`Inovasi KRENOVA`,document.getElementById(`monitor-proposal-author`).textContent=`Inovator: ${r.authorName||r.ketuaNama||`-`}`,i&&(document.getElementById(`monitor-tahap`).value=i.tahapPenerapan||`1. Riset / Prototipe Laboratorium`,document.getElementById(`monitor-pengguna`).value=i.jumlahPengguna||0,document.getElementById(`monitor-mitra`).value=i.mitraKerjasama||``,document.getElementById(`monitor-dampak`).value=i.dampakSosialEkonomi||``,document.getElementById(`monitor-kebutuhan`).value=i.kebutuhanPembinaan||``,document.getElementById(`monitor-link`).value=i.linkDokumentasi||``),S(),t.showModal()}async function $t(){let e=document.getElementById(`table-admin-monitoring-body`);e&&(e.innerHTML=`
            <tr>
                <td colspan="7" class="p-8 text-center text-slate-400 text-xs">
                    <div class="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-500 mb-2"></div>
                    <p>Memuat data monitoring inovasi daerah...</p>
                </td>
            </tr>
        `);try{let[e,t]=await Promise.all([D(),h()]),n=t.map(t=>{let n=e.find(e=>e.proposalId===t.id);return{id:n?n.id:`draft-${t.id}`,hasReport:!!n,proposalId:t.id,proposalTitle:t.title,inovatorName:t.authorName||t.ketuaNama||`Inovator`,bidang:t.bidang||t.category||`Umum`,tahapPenerapan:n?.tahapPenerapan||`Belum Dilaporkan`,jumlahPengguna:n?.jumlahPengguna||0,mitraKerjasama:n?.mitraKerjasama||`-`,dampakSosialEkonomi:n?.dampakSosialEkonomi||`-`,kebutuhanPembinaan:n?.kebutuhanPembinaan||`-`,linkDokumentasi:n?.linkDokumentasi||``,statusPembinaan:n?.statusPembinaan||`Dalam Pemantauan`,catatanBapperida:n?.catatanBapperida||``,updatedAt:n?.updatedAt||n?.createdAt||t.updatedAt||t.createdAt}});Yt=n;let r=n.length,i=n.filter(e=>e.tahapPenerapan.includes(`Komersialisasi`)||e.tahapPenerapan.includes(`Produksi`)).length,a=n.filter(e=>e.tahapPenerapan.includes(`Diadopsi`)).length,o=n.filter(e=>e.kebutuhanPembinaan&&e.kebutuhanPembinaan!==`-`).length,s=document.getElementById(`stat-monitor-total`),c=document.getElementById(`stat-monitor-komersil`),l=document.getElementById(`stat-monitor-adopsi`),u=document.getElementById(`stat-monitor-bantuan`);s&&(s.textContent=r),c&&(c.textContent=i),l&&(l.textContent=a),u&&(u.textContent=o),tn(n)}catch(e){console.error(`Error loading admin monitoring:`,e)}}function en(){let e=document.getElementById(`input-search-monitoring`)?.value.toLowerCase().trim()||``,t=document.getElementById(`filter-stage-monitoring`)?.value||``;tn(Yt.filter(n=>{let r=n.proposalTitle.toLowerCase().includes(e)||n.inovatorName.toLowerCase().includes(e)||n.bidang.toLowerCase().includes(e),i=!t||n.tahapPenerapan.toLowerCase().includes(t.toLowerCase());return r&&i}))}function tn(e){let t=document.getElementById(`table-admin-monitoring-body`);t&&(e.length===0?t.innerHTML=`
            <tr>
                <td colspan="7" class="p-8 text-center text-slate-400 text-xs">
                    Tidak ada data monitoring yang sesuai filter.
                </td>
            </tr>
        `:(t.innerHTML=e.map((e,t)=>{let n=e.hasReport;return`
            <tr class="hover:bg-white/5 transition-colors border-b border-white/5">
                <td class="p-4 text-xs font-mono text-slate-400 text-center">${t+1}</td>
                <td class="p-4">
                    <span class="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 block">${e.bidang}</span>
                    <h5 class="text-xs font-bold text-white mt-0.5 line-clamp-1">${e.proposalTitle}</h5>
                    <span class="text-[11px] text-slate-400 block mt-0.5">${e.inovatorName}</span>
                </td>
                <td class="p-4">
                    <span class="px-2.5 py-1 rounded-full text-[11px] font-semibold ${n?`bg-cyan-500/15 text-cyan-300 border border-cyan-500/30`:`bg-slate-800 text-slate-500 border border-slate-700`}">
                        ${e.tahapPenerapan}
                    </span>
                </td>
                <td class="p-4 text-xs font-bold text-emerald-400">
                    ${e.jumlahPengguna} Orang
                </td>
                <td class="p-4 text-xs text-slate-300 max-w-xs truncate">
                    ${e.mitraKerjasama}
                </td>
                <td class="p-4">
                    <span class="px-2.5 py-1 rounded-full text-[10px] font-bold ${rn(e.statusPembinaan)}">
                        ${e.statusPembinaan}
                    </span>
                </td>
                <td class="p-4 text-center">
                    <button type="button" data-admin-detail-monitor="${e.id}"
                        class="px-3 py-1.5 rounded-lg bg-indigo-600/30 hover:bg-indigo-600 border border-indigo-500/40 text-indigo-300 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1 mx-auto">
                        <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                        <span>Detail & Bina</span>
                    </button>
                </td>
            </tr>
        `}).join(``),t.querySelectorAll(`[data-admin-detail-monitor]`).forEach(e=>{e.addEventListener(`click`,()=>{nn(e.getAttribute(`data-admin-detail-monitor`))})}),S()))}function nn(e){let t=document.getElementById(`modal-detail-monitoring`);if(!t)return;let n=Yt.find(t=>t.id===e);if(!n)return;document.getElementById(`detail-monitor-id`).value=n.id.startsWith(`draft-`)?``:n.id,document.getElementById(`detail-monitor-bidang`).textContent=n.bidang,document.getElementById(`detail-monitor-title`).textContent=n.proposalTitle,document.getElementById(`detail-monitor-author`).textContent=`Inovator: ${n.inovatorName}`,document.getElementById(`detail-monitor-tahap-badge`).textContent=n.tahapPenerapan,document.getElementById(`detail-monitor-users`).textContent=`${n.jumlahPengguna} Pemanfaat`,document.getElementById(`detail-monitor-mitra-count`).textContent=n.mitraKerjasama===`-`?`0`:n.mitraKerjasama.split(`,`).length,document.getElementById(`detail-monitor-updated-at`).textContent=n.updatedAt?new Date(n.updatedAt).toLocaleDateString(`id-ID`):`-`,document.getElementById(`detail-monitor-dampak`).textContent=n.dampakSosialEkonomi,document.getElementById(`detail-monitor-mitra`).textContent=n.mitraKerjasama,document.getElementById(`detail-monitor-kebutuhan`).textContent=n.kebutuhanPembinaan||`Tidak ada permohonan khusus`;let r=document.getElementById(`detail-monitor-link-wrapper`),i=document.getElementById(`detail-monitor-link`);n.linkDokumentasi&&r&&i?(i.href=n.linkDokumentasi,r.classList.remove(`hidden`)):r&&r.classList.add(`hidden`),document.getElementById(`detail-monitor-status-pembinaan`).value=n.statusPembinaan||`Dalam Pemantauan`,document.getElementById(`detail-monitor-catatan-admin`).value=n.catatanBapperida||``,S(),t.showModal()}function rn(e){switch(e){case`Pendampingan HKI & Paten`:return`bg-purple-500/20 text-purple-300 border border-purple-500/30`;case`Uji Sertifikasi & Standarisasi`:return`bg-cyan-500/20 text-cyan-300 border border-cyan-500/30`;case`Inkubasi & Jejaring Mitra Industri`:return`bg-amber-500/20 text-amber-300 border border-amber-500/30`;case`Rekomendasi Adopsi OPD / Pemkot`:return`bg-emerald-500/20 text-emerald-300 border border-emerald-500/30`;default:return`bg-indigo-500/20 text-indigo-300 border border-indigo-500/30`}}var an=e({activateDashboardPanel:()=>bn,initializeRoleDashboard:()=>vn,loadPanelData:()=>Sn,updateDashboardHeader:()=>xn}),on;function sn(){return on||=I(()=>import(`./presentations-certificates-TuWXnPAz.js`).then(e=>(e.initPresentationsAndCertificatesModule(),e)),__vite__mapDeps([32,27,2,1,28,29,30,31]),import.meta.url),on}var X=(e,...t)=>sn().then(n=>n[e](...t));window.viewCertificate=(...e)=>X(`viewCertificate`,...e),window.verifyCertificatePublic=(...e)=>X(`verifyCertificatePublic`,...e),d();var cn=document.getElementById(`btn-auth-action`),Z=document.getElementById(`nav-user-email`),ln=document.getElementById(`dashboard-welcome`),un=document.getElementById(`btn-create-proposal`),dn=document.getElementById(`tab-login`),fn=document.getElementById(`tab-register`),Q=document.getElementById(`form-login`),$=document.getElementById(`form-register`),pn=document.getElementById(`btn-back-to-landing`),mn=document.getElementById(`btn-google-auth`),hn=document.getElementById(`btn-x-auth`),gn=document.getElementById(`btn-facebook-auth`),_n={peserta:[{label:`Proposal Saya`,icon:`folder`,panel:`panel-peserta-proposals`,subtitle:`Kelola proposal inovasi Anda di sini`},{label:`Panduan Peserta`,icon:`book-open`,href:`panduan-peserta.html`},{label:`Jadwal Presentasi`,icon:`video`,panel:`panel-peserta-presentasi`,subtitle:`Sesi sidang & wawancara finalis inovasi`},{label:`Sertifikat Digital`,icon:`award`,panel:`panel-peserta-sertifikat`,subtitle:`Unduh dan cetak sertifikat resmi ber-QR`},{label:`Notifikasi`,icon:`bell`,panel:`panel-peserta-notifications`,subtitle:`Pemberitahuan lolos, revisi, jadwal, dan tenggat waktu`},{label:`Monitoring Inovasi`,icon:`trending-up`,panel:`panel-peserta-monitoring`,subtitle:`Perkembangan penerapan & pembinaan pascalomba`},{label:`Edit Profil`,icon:`user`,panel:`panel-peserta-profile`,subtitle:`Perbarui profil dan informasi kontak Anda`}],juri:[{label:`Statistik Juri`,icon:`bar-chart-2`,panel:`panel-juri-stats`,subtitle:`Rangkuman penilaian proposal Anda`},{label:`Penilaian Proposal`,icon:`award`,panel:`panel-juri-penilaian`,subtitle:`Evaluasi dan beri nilai proposal peserta`},{label:`Jadwal Kegiatan`,icon:`calendar`,panel:`panel-juri-jadwal`,subtitle:`Jadwal entri proposal dan penilaian`}],admin:[{label:`Beranda`,icon:`bar-chart-2`,panel:`panel-admin-stats`,subtitle:`Statistik dan ringkasan data kompetisi`},{label:`Kelola Proposal`,icon:`file-text`,panel:`panel-admin-proposals`,subtitle:`Verifikasi administrasi proposal peserta`},{label:`Kriteria Penilaian`,icon:`list-checks`,panel:`panel-admin-kriteria`,subtitle:`Atur kriteria dan bobot penilaian juri serta analisis AI`},{label:`Kelola Penilaian`,icon:`award`,panel:`panel-admin-penilaian`,subtitle:`Pantau rekapitulasi skor dari dewan juri`},{label:`Presentasi Finalis`,icon:`video`,panel:`panel-admin-presentasi`,subtitle:`Manajemen jadwal dan sesi sidang finalis`},{label:`Sertifikat Digital`,icon:`file-badge`,panel:`panel-admin-sertifikat`,subtitle:`Penerbitan sertifikat digital resmi & pemenang`},{label:`Kelola Jadwal`,icon:`calendar`,panel:`panel-admin-jadwal`,subtitle:`Konfigurasi linimasa kompetisi`},{label:`Kelola Timeline`,icon:`clock`,panel:`panel-admin-timeline`,subtitle:`Manajemen tahapan dan linimasa kegiatan kompetisi`},{label:`Kelola Bidang`,icon:`tag`,panel:`panel-admin-bidang`,subtitle:`Manajemen kategori / bidang lomba`},{label:`Kelola Users`,icon:`user-check`,panel:`panel-admin-users`,subtitle:`Manajemen seluruh user dalam sistem`},{label:`Hasil Polling`,icon:`thumbs-up`,panel:`panel-admin-polling`,subtitle:`Hasil suara/vote polling proposal inovasi`},{label:`Integrasi API`,icon:`network`,panel:`panel-admin-api`,subtitle:`API Key & integrasi data proposal ke aplikasi lokal`},{label:`Monitoring Daerah`,icon:`trending-up`,panel:`panel-admin-monitoring`,subtitle:`Pemantauan difusi inovasi & pembinaan BAPPERIDA`}]};_e(async e=>{(!e||R.currentUser&&R.currentUser.uid!==e.uid)&&ee(),Ee(e),de.value=e;let t=document.getElementById(`floating-countdown`),n=document.querySelector(`header`),r=document.querySelector(`.gov-topbar-stripe`),i=document.querySelector(`.gov-topbar-stripe + div`);if(e){n&&(n.style.display=`none`),r&&(r.style.display=`none`),i&&(i.style.display=`none`),fe.value=!0,Z&&(Z.textContent=e.email,Z.classList.remove(`hidden`)),cn&&(cn.innerHTML=`<i data-lucide="log-out" class="w-4 h-4"></i><span>Keluar Portal</span>`),ln&&(ln.textContent=`Selamat datang kembali, ${e.fullName||e.email}`),t&&(e.role===`admin`||e.role===`juri`?t.classList.add(`hidden`):t.classList.remove(`hidden`));try{let t=document.querySelector(`.view-section.active`);t&&[`section-landing`,`section-auth`].includes(t.id)&&await w(`section-dashboard`),En(),(await Promise.allSettled([Te(),Vt(e.id||e.uid),vn(e)])).some(e=>e.status===`rejected`)&&O(`Sebagian data dashboard belum berhasil dimuat. Silakan coba lagi.`,`warning`)}catch(e){O(e.message||`Gagal menyiapkan dashboard.`,`error`)}finally{R.currentUser===e&&(fe.value=!1)}}else{de.value=null,n&&(n.style.display=``),r&&(r.style.display=``),i&&(i.style.display=``),fe.value=!1,Vt(null),Z&&(Z.textContent=``,Z.classList.add(`hidden`)),cn&&(cn.innerHTML=`<i data-lucide="log-in" class="w-4 h-4"></i><span>Login</span>`),t&&t.classList.remove(`hidden`);let e=document.querySelector(`.view-section.active`);e&&(e.id===`section-dashboard`||e.id===`section-form`)&&w(`section-landing`),new URLSearchParams(window.location.search).get(`login`)===`true`&&(w(`section-auth`),window.history.replaceState({},document.title,window.location.pathname))}S()});function vn(e){let t=document.getElementById(`sidebar-user-avatar`),n=document.getElementById(`sidebar-user-name`),r=document.getElementById(`sidebar-user-email`),i=document.getElementById(`sidebar-user-role-badge`),a=e.fullName||e.email.split(`@`)[0];t&&(t.textContent=a[0].toUpperCase()),n&&(n.textContent=a),r&&(r.textContent=e.email),i&&(i.textContent=(e.role||`peserta`).toUpperCase(),i.className=`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider `,e.role===`admin`?i.className+=`bg-rose-500/10 text-rose-400 border border-rose-500/20`:e.role===`juri`?i.className+=`bg-cyan-500/10 text-cyan-400 border border-cyan-500/20`:i.className+=`bg-indigo-500/10 text-indigo-400 border border-indigo-500/20`);let o=_n[e.role||`peserta`]||[];le.value=o.map(e=>e.href?e:{...e,onselect:()=>bn(e.panel,e.label,e.subtitle)});let s=o.length?bn(o[0].panel,o[0].label,o[0].subtitle):Promise.resolve();return S(),s}var yn=0;async function bn(e,t,n,r){let i=++yn;if(await Le(e),i!==yn)return;se(e);let a=``,o=null;return e===`panel-peserta-proposals`?(a=`
      <button id="btn-create-proposal-header" class="btn-glow px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/10 active:scale-98 transition-all flex items-center gap-1.5">
        <i data-lucide="plus" class="w-4 h-4"></i>
        <span>Buat Proposal Baru</span>
      </button>
    `,o=()=>Oe()):e===`panel-admin-users`?(a=`
      <button id="btn-admin-add-user" class="btn-glow px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/10 active:scale-98 transition-all flex items-center gap-1.5">
        <i data-lucide="user-plus" class="w-4 h-4"></i>
        <span>Tambah User</span>
      </button>
    `,o=()=>pt()):e===`panel-admin-bidang`?(a=`
      <button id="btn-admin-add-bidang" class="btn-glow px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/10 active:scale-98 transition-all flex items-center gap-1.5">
        <i data-lucide="plus" class="w-4 h-4"></i>
        <span>Tambah Bidang</span>
      </button>
    `,o=()=>bt()):e===`panel-admin-timeline`?(a=`
      <button id="btn-admin-add-timeline" class="btn-glow px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/10 active:scale-98 transition-all flex items-center gap-1.5">
        <i data-lucide="plus" class="w-4 h-4"></i>
        <span>Tambah Tahapan</span>
      </button>
    `,o=()=>Ct()):e===`panel-admin-penilaian`?(a=`
      <button id="btn-print-evaluations-report" class="btn-glow px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/10 active:scale-98 transition-all flex items-center gap-1.5">
        <i data-lucide="printer" class="w-4 h-4"></i>
        <span>Cetak Laporan Hasil</span>
      </button>
    `,o=()=>jt()):e===`panel-admin-presentasi`?(a=`
      <button id="btn-admin-add-presentation-header" class="btn-glow px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/10 active:scale-98 transition-all flex items-center gap-1.5">
        <i data-lucide="plus" class="w-4 h-4"></i>
        <span>Jadwalkan Presentasi</span>
      </button>
    `,o=()=>X(`openPresentationModal`)):e===`panel-admin-sertifikat`&&(a=`
      <button id="btn-admin-add-certificate-header" class="btn-glow px-4 py-2.5 bg-amber-600 hover:bg-amber-500 text-slate-950 font-extrabold rounded-xl text-xs shadow-lg shadow-amber-600/20 active:scale-98 transition-all flex items-center gap-1.5">
        <i data-lucide="award" class="w-4 h-4"></i>
        <span>Terbitkan Sertifikat</span>
      </button>
    `,o=()=>X(`openCertificateModal`)),xn(t,n,a,o),Sn(e)}function xn(e,t,n=``,r=null){let i=null;if(n&&r){let e=new DOMParser().parseFromString(n,`text/html`).querySelector(`button`);e&&(i={id:e.id,className:e.className,icon:e.querySelector(`[data-lucide]`)?.getAttribute(`data-lucide`)||`plus`,label:e.textContent.trim(),onclick:r})}oe.value={title:e,subtitle:t,action:i}}async function Sn(e){if(R.currentUser)try{e===`panel-peserta-proposals`?await Xe():e===`panel-peserta-presentasi`?await X(`loadPesertaPresentation`):e===`panel-peserta-sertifikat`?await X(`loadPesertaCertificates`):e===`panel-peserta-notifications`?await Ut(R.currentUser.id||R.currentUser.uid):e===`panel-peserta-monitoring`?await Zt(R.currentUser.id||R.currentUser.uid):e===`panel-peserta-profile`?Qe():e===`panel-juri-stats`?await tt():e===`panel-juri-penilaian`?await nt():e===`panel-admin-stats`?await ft():e===`panel-admin-bidang`?await vt():e===`panel-admin-timeline`?await xt():e===`panel-admin-proposals`?await J():e===`panel-admin-penilaian`?await Ot():e===`panel-admin-presentasi`?await X(`loadAdminPresentations`):e===`panel-admin-sertifikat`?await X(`loadAdminCertificates`):e===`panel-admin-monitoring`?await $t():e===`panel-admin-users`?await gt():e===`panel-admin-polling`?await Mt():e===`panel-admin-api`?await Lt():e===`panel-admin-jadwal`&&await It()}catch(e){O(e.message||`Gagal memuat data panel.`,`error`)}}function Cn(){dn&&fn&&Q&&$&&(dn.addEventListener(`click`,()=>{dn.className=`flex-1 text-center font-display font-extrabold text-lg pb-2 border-b-2 border-indigo-500 text-white transition-all`,fn.className=`flex-1 text-center font-display font-bold text-lg pb-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 transition-all`,Q.classList.remove(`hidden`),$.classList.add(`hidden`)}),fn.addEventListener(`click`,()=>{fn.className=`flex-1 text-center font-display font-extrabold text-lg pb-2 border-b-2 border-indigo-500 text-white transition-all`,dn.className=`flex-1 text-center font-display font-bold text-lg pb-2 border-b-2 border-transparent text-slate-400 hover:text-slate-200 transition-all`,$.classList.remove(`hidden`),Q.classList.add(`hidden`)})),Q&&Q.addEventListener(`submit`,async e=>{e.preventDefault();let t=document.getElementById(`login-email`)?.value.trim(),n=document.getElementById(`login-password`)?.value;P(`Memverifikasi kredensial...`);try{let e=await ye(t,n);O(`Selamat datang kembali, ${e.email}!`,`success`),Q.reset()}catch(e){O(F(e),`error`)}finally{N()}}),$&&$.addEventListener(`submit`,async e=>{e.preventDefault();let t=document.getElementById(`register-name`)?.value.trim(),n=document.getElementById(`register-email`)?.value.trim(),r=document.getElementById(`register-password`)?.value;if(!r||r.length<6)O(`Password minimal berukuran 6 karakter!`,`warning`);else{P(`Membuat akun baru...`);try{await he(n,r,t),O(`Akun berhasil didaftarkan!`,`success`),$.reset()}catch(e){O(F(e),`error`)}finally{N()}}}),mn&&mn.addEventListener(`click`,async()=>{P(`Menghubungkan dengan Google...`);try{let e=await me();e&&O(`Berhasil masuk dengan Google: ${e.fullName||e.email}`,`success`)}catch(e){O(F(e),`error`)}finally{N()}}),hn&&hn.addEventListener(`click`,async()=>{P(`Menghubungkan dengan X...`);try{let e=await ve();e&&O(`Berhasil masuk dengan X: ${e.fullName||e.email}`,`success`)}catch(e){O(F(e),`error`)}finally{N()}}),gn&&gn.addEventListener(`click`,async()=>{P(`Menghubungkan dengan Facebook...`);try{let e=await ge();e&&O(`Berhasil masuk dengan Facebook: ${e.fullName||e.email}`,`success`)}catch(e){O(F(e),`error`)}finally{N()}}),document.addEventListener(`click`,async e=>{if(e.target.closest(`#btn-auth-action`)){if(R.currentUser){P(`Mengakhiri sesi...`);try{await be(),O(`Anda telah keluar dari portal.`,`info`),w(`section-landing`)}catch{O(`Gagal keluar dari sesi.`,`error`)}finally{N()}}else w(`section-auth`)}}),pn&&pn.addEventListener(`click`,()=>{w(`section-landing`)}),un&&un.addEventListener(`click`,()=>{Oe()}),window.addEventListener(`krenova:proposalSaved`,async()=>{R.currentUser&&(R.currentUser.role===`peserta`?await Xe():R.currentUser.role===`admin`&&await J())})}var wn=!1,Tn=!1;function En(){Tn||(Tn=!0,Ye(),$e(e=>vn(e)),st(),Pt(),zt(),Xt(),Object.entries({"btn-close-juri-modal":`modal-admin-juri`,"btn-close-bidang-modal":`modal-admin-bidang`,"btn-close-score-modal":`modal-juri-score`,"btn-close-eval-modal":`modal-admin-juri-evaluations`}).forEach(([e,t])=>{document.getElementById(e)?.addEventListener(`click`,()=>{document.getElementById(t)?.close()})}))}function Dn(){if(wn)return;wn=!0,T(),Ye(),xe().catch(e=>O(F(e),`error`)),Te().catch(()=>{}),we(),Re(),ze(),Cn();let e=new URLSearchParams(window.location.search);(e.has(`verify_cert`)||e.has(`certificate`))&&(En(),X(`verifyCertificatePublic`,e.get(`verify_cert`)||e.get(`certificate`)))}document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,Dn):Dn();export{_t as C,Me as D,je as E,St as S,Ne as T,pt as _,vt as a,bn as activateDashboardPanel,kt as b,Mt as c,xt as d,gt as f,Ct as g,bt as h,Lt as i,vn as initializeRoleDashboard,J as l,Sn as loadPanelData,wt as m,Ft as n,It as o,At as p,Pt as r,Ot as s,an as t,ft as u,xn as updateDashboardHeader,jt as v,Ae as w,Dt as x,yt as y};