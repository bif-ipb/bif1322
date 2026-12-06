// Curated from each team's public GitHub issues on 6 December 2026.
// Sources identify where the team submitted a link; external sharing permissions may differ.
const org='https://github.com/Pembangunan-Perangkat-Lunak-BIF-IPB';
export const repository=id=>`${org}/kelompok-${String(id).padStart(2,'0')}`;
const issue=(id,n)=>`${repository(id)}/issues/${n}`;
const drive=id=>`https://drive.google.com/file/d/${id}/view`;
const folder=id=>`https://drive.google.com/drive/folders/${id}`;
const doc=(title,href,phase,source)=>({title,href,phase,source});
const phases=['Perencanaan & kebutuhan','Rancangan sistem','Pembangunan aplikasi'];
export {phases};
export const documents={
  1:{board:'https://github.com/orgs/Pembangunan-Perangkat-Lunak-BIF-IPB/projects/7/views/1?layout_template=board',boardSource:issue(1,3),items:[
    doc('Proposal revisi',drive('1T6A3NHFmV99-vIbrfUoK_OEC3PakrxFf'),0,issue(1,3)),
    doc('Software Development Plan',folder('1aD3G-0GDnmNVKfETsR8_EslguBEq97WS'),0,issue(1,3)),
    doc('Spesifikasi Kebutuhan Perangkat Lunak',folder('1juAZWVzl6i0U8hhOyS0b6BGCWxng9RrX'),0,issue(1,4)),
    doc('Arsitektur modular',folder('1vXCSb054GrUb2LWSJxCHtL8ZnVv7BmYm'),1,issue(1,5)),
    doc('Desain antarmuka & wireframe',folder('1lJkeQ8v9eet-2U2lglVa1yHWPkRMUXln'),1,issue(1,6)),
    doc('Rancangan GENOPATH di Figma','https://www.figma.com/design/WDG1ni69FbE0EIdAHLjHST/GENOPATH-UI?node-id=43-167&p=f&t=uPA0vWAQu3fO34Oq-0',1,issue(1,6)),
    doc('Laporan pembangunan & finalisasi',folder('15DS8IqhAfujKI64g2_J1u6u5jVZdrHBC'),2,issue(1,14)),
    doc('Panduan aplikasi',`${repository(1)}#readme`,2,`${repository(1)}#readme`),
    doc('Kontrak backend untuk demo',`${repository(1)}/blob/main/docs/backend-ecoli-demo-contract.md`,2,`${repository(1)}/blob/main/docs/backend-ecoli-demo-contract.md`)
  ]},
  2:{board:'https://github.com/orgs/Pembangunan-Perangkat-Lunak-BIF-IPB/projects/4/views/1',boardSource:issue(2,3),items:[
    doc('Proposal revisi',folder('1nq89pL0NHCkia7aL9sCXVvAVtaVAJ2TQ'),0,issue(2,3)),
    doc('Software Development Plan',folder('1ND8kqGMT44m9pbhRJWk8OKZLxD1Ebe9V'),0,issue(2,3)),
    doc('SKPL & arsitektur modular',folder('1eJb-1pIxQGixCl6iIKTMNKVvY6CpTN_U'),0,issue(2,5)),
    doc('Desain antarmuka & wireframe',folder('1m0DN5QZIdkpueDRQymE378_PyWLycr8G'),1,issue(2,6)),
    doc('Rancangan JIWASKU di Figma','https://www.figma.com/design/gnl9xfWLmRljATO4COTMRC/Kura-Kura-GWAS-Team?node-id=0-1&p=f&t=G5nYL59IQamt1Y83-0',1,issue(2,6)),
    doc('Catatan implementasi & pengujian',`${repository(2)}/issues?q=is%3Aissue`,2,`${repository(2)}/issues`)
  ]},
  3:{board:'https://github.com/orgs/Pembangunan-Perangkat-Lunak-BIF-IPB/projects/9',boardSource:issue(3,2),items:[
    doc('Proposal revisi',drive('1h6H6lg2SFx_SlULbLZy3pw9BI3GIMnCl'),0,issue(3,2)),
    doc('Software Development Plan',drive('1dLWMBs1JKSCHQUz5bE8piBu-VwG5zs6o'),0,issue(3,2)),
    doc('Spesifikasi Kebutuhan Perangkat Lunak',drive('19IJIEmPX4s2RPa-NcGpxklAcMEsRYRrM'),0,issue(3,3)),
    doc('Arsitektur modular',drive('1jV6uJIuvwMoXf3M9W5uQJsM9PEoH_8p1'),1,issue(3,4)),
    doc('Desain antarmuka & wireframe',drive('1P5GjGMHhPuwE4TrdzEzUFFEwP7nkW519'),1,issue(3,5)),
    doc('Rancangan Human GVC di Figma','https://www.figma.com/design/NMFTnymVm0Aa8ZNYjP0neC/HUMANGVC?node-id=0-1&t=u2iQOhEbeseQhig0-1',1,issue(3,5)),
    doc('Panduan proyek',`${repository(3)}#readme`,2,`${repository(3)}#readme`)
  ]},
  4:{board:'https://github.com/users/irawadirakan/projects/3/views/3',boardSource:issue(4,2),items:[
    doc('Proposal revisi','https://ipb.link/proposal-revisi-kel-4',0,issue(4,2)),
    doc('Software Development Plan','https://ipb.link/sdp-gwasena-kel-4',0,issue(4,2)),
    doc('Spesifikasi Kebutuhan Perangkat Lunak','https://ipb.link/skpl-kel4-gwasena',0,issue(4,3)),
    doc('Arsitektur modular','https://ipb.link/lkp4',1,issue(4,4)),
    doc('Desain antarmuka & wireframe',folder('1WpelMR8AHkbCQj5dzV5etsbC32R50G_G'),1,issue(4,5)),
    doc('Purwarupa GWASena','https://ipb.link/purwarupa-gwasena-kel4',1,issue(4,5)),
    doc('Laporan pembangunan — Pertemuan 7','https://github.com/user-attachments/files/33726825/LKP.7-.Kelompok.4.pdf',2,issue(4,7)),
    doc('Laporan pembangunan — Pertemuan 8',drive('1Gmw1c3PE4y1wZenbPKmCBED8fH90tYzi'),2,issue(4,8)),
    doc('Repositori aplikasi GWASena','https://github.com/irawadirakan/Repo-GWASena',2,issue(4,7))
  ]},
  5:{board:'https://github.com/orgs/Pembangunan-Perangkat-Lunak-BIF-IPB/projects/16',boardSource:issue(5,33),items:[
    doc('Proposal revisi',folder('1TsaXMmtlGUDXduW8DYV8gV5gRRDonnOst'),0,issue(5,33)),
    doc('Software Development Plan',drive('1aEQs0gEamzIz_b8jx1wtyCWpZ_VJmnyF'),0,issue(5,33)),
    doc('Spesifikasi Kebutuhan Perangkat Lunak',drive('1GqD2fVzLe3QCyzz9PnE_mru5AFH7UGkB'),0,issue(5,33)),
    doc('Arsitektur modular',drive('1gcP09ztYRwEucSxq_E-3P3W-N1AeUX87'),1,issue(5,12)),
    doc('Desain antarmuka & wireframe','https://github.com/user-attachments/files/32564246/LKP.5.PPL.KELOMPOK.5.DESAIN.ANTARMUKA.DAN.WIREFRAME.pdf',1,issue(5,13)+'#issuecomment-5795525064'),
    doc('Rancangan VarEscape di Figma','https://www.figma.com/design/jHaRPE3OLIvPpD8adSrJLo/High-Fidelity-VarEscape-BIFIVE--Copy-?node-id=0-1&t=DIMgJt2qeQSUcDXJ-1',1,issue(5,13)),
    doc('Catatan perubahan rancangan','https://docs.google.com/document/d/1HtARdMDzV1a5ei7ohlnkOJcYebUUo_NXFxCNunE-6sU/edit',1,issue(5,33)),
    doc('Laporan pembangunan — Pertemuan 9','https://github.com/user-attachments/files/34340748/LKP_PPL_VarEscape_M9.pdf',2,issue(5,21)),
    doc('Panduan instalasi & penggunaan',`${repository(5)}#readme`,2,`${repository(5)}#readme`),
    doc('Dokumentasi API',`${repository(5)}/blob/main/backend_final/docs/api.md`,2,`${repository(5)}/blob/main/backend_final/docs/api.md`)
  ]},
  6:{board:'https://github.com/orgs/Pembangunan-Perangkat-Lunak-BIF-IPB/projects/6',boardSource:issue(6,2),items:[
    doc('Software Development Plan',drive('12z06HUoecb-2Nl2TUUihJuOPMO_ODwRH'),0,issue(6,2)),
    doc('Spesifikasi Kebutuhan Perangkat Lunak',drive('1G9Cdhnz2mdl6lXP39f6q8kYsomDkHnh6'),0,issue(6,3)),
    doc('Arsitektur modular',drive('1Lb6_piyepW8xvdgE6d6PyiWnlqGrKGjv'),1,issue(6,4)),
    doc('Desain antarmuka & wireframe',drive('115rhoyjCWRTjqBiWnMD3nkbgtKM81QNr'),1,issue(6,5)),
    doc('Rancangan EcoGWAS di Figma','https://www.figma.com/design/pa6mb3MYBqXMy7FfXrwL9Z/PPL-Rancangan-UI?node-id=0-1&t=inJiiM2eJyWUS2wC-1',1,issue(6,5)),
    doc('Laporan pembangunan — Pertemuan 6','https://github.com/user-attachments/files/32810115/Kelompok.6.PPL.M6.pdf',2,issue(6,9)+'#issuecomment-5893444579')
  ]},
  7:{board:'https://github.com/users/elslyer/projects/1',boardSource:issue(7,3)+'#issuecomment-5496466144',items:[
    doc('Proposal revisi',drive('1nqYKNUxuS4D8ymnl-_LFqY6C0cm7POyf'),0,issue(7,3)+'#issuecomment-5496466144'),
    doc('Software Development Plan',drive('1NNSK3nvzyAnzY-WhxhsQ5nU0JeEBjx1i'),0,issue(7,3)+'#issuecomment-5496466144'),
    doc('Spesifikasi Kebutuhan Perangkat Lunak',drive('14G98e0HMAH3eAjOnxjDiKGkECsXl7vNl'),0,issue(7,6)),
    doc('Rancangan MutaTrack di Figma','https://ipb.link/mutatrack-figma',1,issue(7,7)),
    doc('Laporan pembangunan — Pertemuan 8',issue(7,10),2,issue(7,10))
  ]},
  8:{board:'https://github.com/orgs/Pembangunan-Perangkat-Lunak-BIF-IPB/projects/8',boardSource:issue(8,7),items:[
    doc('Proposal revisi',drive('1zD4bxJDQo4VCIPCUWaqpcRXZgTP8wkqV'),0,issue(8,7)),
    doc('Software Development Plan',drive('1F2XERhRY8EU4VG1MbtsEXpg_XyQztMXo'),0,issue(8,7)),
    doc('Spesifikasi Kebutuhan Perangkat Lunak',drive('1UIln9DWeixmOexHROmt9TO8LxitP6EYd'),0,issue(8,7)),
    doc('Arsitektur modular',drive('1U9eGcFaoK1bAklZtAA8ezM3P_1RrOJKa'),1,issue(8,7)),
    doc('Desain antarmuka & wireframe',drive('1bK317A_WRQ5I8Jf65NFzixOdVqhkKUL_'),1,issue(8,7)),
    doc('Rancangan GenoSphere-GWAS di Figma','https://www.figma.com/design/7hmPopoF5O8CZRBOm64JLT/PPL?node-id=0-1&t=5B0Ewm1LgAzRAoe3-1',1,issue(8,7)),
    doc('Laporan pembangunan aplikasi',drive('1wSbrU35C1AfsdrHV5KrzLTg-l7VgMzO1'),2,issue(8,7))
  ]}
};
