/**
 * Verified engineering case studies, supporting works, and live 3D STL catalog.
 * Only staged assets in ./assets/img/ and ./assets/models/ are referenced.
 * Every skillIds entry matches a skill.id in js/data/profile.js.
 */

export const FEATURED_PROJECTS = [
  {
    slug: 'eco-crush',
    year: '2026',
    status: 'completed',
    category: { en: 'Tool Design · Product Engineering', id: 'Desain Perkakas · Rekayasa Produk' },
    badge: { en: 'Top 20 ISC 2026', id: 'Top 20 ISC 2026' },
    title: {
      en: 'Eco-Crush: Multi-Container Manual Crusher',
      id: 'Eco-Crush: Alat Pengepres Botol & Kaleng Manual'
    },
    tagline: {
      en: 'Compact manual lever-press tool engineered to cut plastic bottle & can waste volume by ~80%.',
      id: 'Alat pengepres tuas manual ringkas untuk memangkas volume sampah botol plastik & kaleng hingga ±80%.'
    },
    coverImage: './assets/img/eco-crush-cad.jpg',
    hasLive3dCover: false,
    hasOngoingPlaceholder: false,
    cadModelId: 'eco-crush-assy',
    skillIds: [
      'solidworks',
      'gdt-drafting',
      'dfm-assembly',
      'surface-sheetmetal',
      'fea-simulation',
      'engineering-calc',
      'bom-project-mgmt'
    ],
    tools: ['SOLIDWORKS', 'ASTM D638 Ref.', 'BOM / BOQ', 'S-Curve Tracking', '2D Fabrication Drawings'],
    metrics: [
      { label: { en: 'Container Range', id: 'Rentang Wadah' }, value: '240 ml – 1.5 L' },
      { label: { en: 'Volume Reduction', id: 'Reduksi Volume' }, value: '~80% (~20% final)' },
      { label: { en: 'ISC 2026 Result', id: 'Hasil ISC 2026' }, value: 'Rank 14 / Top 20' },
      { label: { en: 'Actuation', id: 'Penggerak' }, value: 'Manual Lever Press' }
    ],
    problem: {
      en: 'Household and campus waste bins fill rapidly with uncrushed PET bottles (240 ml–1.5 L) and metal beverage cans, inflating storage footprint and collection frequency.',
      id: 'Tempat sampah rumah tangga dan kampus cepat penuh akibat botol PET (240 ml–1,5 L) dan kaleng minuman yang tidak dipres, sehingga memperbesar volume penyimpanan dan frekuensi pengangkutan.'
    },
    constraints: {
      en: 'Single-operator manual force without electricity; accommodates both plastic bottles and metal cans; manufacturable with standard workshop processes; documented cost via BOM/BOQ and schedule control via S-Curve.',
      id: 'Pengoperasian manual satu orang tanpa listrik; kompatibel untuk botol plastik maupun kaleng logam; dapat dibuat dengan proses bengkel standar; biaya terkendali melalui BOM/BOQ dan jadwal dengan S-Curve.'
    },
    design: {
      en: 'Developed a rigid lever-press mechanism in SOLIDWORKS with guided crushing travel, ergonomic handle leverage, and removable base clearance tailored for containers from 240 ml cups/bottles up to 1.5 L bottles and metal cans.',
      id: 'Merancang mekanisme tuas tekan kaku di SOLIDWORKS dengan lintasan pres terarah, lengan tuas ergonomis, dan ruang alas yang mendukung wadah mulai 240 ml hingga botol 1,5 L serta kaleng logam.'
    },
    analysis: {
      en: 'Applied ASTM D638-referenced empirical yield calculations to size structural linkages and pivot regions safely under manual crushing loads, paired with structured BOM/BOQ costing and S-Curve planning vs. realization monitoring.',
      id: 'Menerapkan perhitungan tegangan luluh empiris mengacu pada ASTM D638 untuk menentukan dimensi batang mekanisme dan titik engsel secara aman terhadap beban tekan manual, dilengkapi BOM/BOQ dan evaluasi S-Curve rencana vs. realisasi.'
    },
    results: {
      en: 'Fabricated and validated as a functional prototype targeting ~80% volume reduction (down to ~20% initial volume). Recognized as a Top 20 Finalist (Rank 14) in the International Student Competition (ISC) 2026 — Tool Design category (Certificate: 9101/UN50/A.A1/E/KM/2026).',
      id: 'Berhasil difabrikasi menjadi prototipe fungsional dengan target reduksi volume ±80% (tersisa ±20% volume awal). Meraih predikat Finalis Top 20 (Peringkat 14) pada International Student Competition (ISC) 2026 kategori Tool Design (No. Sertifikat: 9101/UN50/A.A1/E/KM/2026).'
    },
    gallery: [
      {
        src: './assets/img/eco-crush-cad.jpg',
        caption: {
          en: 'SOLIDWORKS CAD assembly of the Eco-Crush manual lever-press mechanism.',
          id: 'Assembly CAD SOLIDWORKS mekanisme tuas pengepres manual Eco-Crush.'
        }
      },
      {
        src: './assets/img/eco-crush-proto.jpg',
        caption: {
          en: 'Physical prototype build demonstrating structural layout and container crushing chamber.',
          id: 'Prototipe fisik yang menampilkan tata letak struktur dan ruang pengepresan wadah.'
        }
      },
      {
        src: './assets/img/eco-crush-scurve.png',
        caption: {
          en: 'Project S-Curve comparing planned schedule vs. actual fabrication realization.',
          id: 'Grafik S-Curve proyek membandingkan jadwal rencana dengan realisasi pengerjaan.'
        }
      }
    ]
  },

  {
    slug: 'gokart-failure-analysis',
    year: '2026',
    status: 'completed',
    category: { en: 'Failure Analysis · Metallurgy', id: 'Analisis Kegagalan · Metalurgi' },
    badge: { en: 'ISO 5807 Workflow', id: 'Alur ISO 5807' },
    title: {
      en: 'Ring-5 Go-Kart Wheel Rim Failure Analysis',
      id: 'Analisis Kegagalan Velg Go-Kart Ring-5'
    },
    tagline: {
      en: 'Root-cause investigation combining fractography, OES spectrometry, Micro-Vickers testing, metallography, and CAD redesign.',
      id: 'Investigasi akar masalah melalui fraktografi, spektrometri OES, uji Micro-Vickers, metalografi, dan desain ulang CAD.'
    },
    coverImage: './assets/img/gokart-metallography.jpg',
    hasLive3dCover: false,
    hasOngoingPlaceholder: false,
    cadModelId: 'velg-gokart-ring5',
    skillIds: ['solidworks', 'failure-analysis', 'metallography', 'engineering-calc'],
    tools: ['SOLIDWORKS', 'OES Spectrometry', 'Micro-Vickers', 'Optical Metallography', 'ISO 5807'],
    metrics: [
      { label: { en: 'Specimen', id: 'Spesimen' }, value: 'Ring-5 Go-Kart Rim' },
      { label: { en: 'Hardness (HV)', id: 'Kekerasan (HV)' }, value: '57.8 HV' },
      { label: { en: 'Workflow Std.', id: 'Standar Alur' }, value: 'ISO 5807 Flowchart' },
      { label: { en: 'CAD Deliverable', id: 'Model CAD' }, value: 'Velg_Gokart_Ring5.SLDPRT' }
    ],
    problem: {
      en: 'A Ring-5 Go-Kart wheel rim experienced in-service structural failure. An evidence-driven investigation was required to identify the material grade, fracture characteristics, and root cause before proposing a redesigned geometry.',
      id: 'Velg roda Go-Kart Ring-5 mengalami kegagalan struktur saat pemakaian. Diperlukan investigasi berbasis bukti untuk mengidentifikasi jenis material, karakteristik patahan, dan akar penyebab sebelum menyusun desain ulang.'
    },
    constraints: {
      en: 'Follow a systematic ISO 5807 investigative flowchart; rely strictly on measured laboratory data (visual/macro, chemical composition, hardness, and microstructure); retain Ring-5 mounting compatibility in the redesigned CAD model.',
      id: 'Mengikuti diagram alir investigasi terstruktur standar ISO 5807; berlandaskan data uji laboratorium (visual/makro, komposisi kimia, kekerasan, dan struktur mikro); mempertahankan kompatibilitas dudukan Ring-5 pada desain ulang CAD.'
    },
    design: {
      en: 'Reconstructed the failed rim geometry and produced a redesigned solid model (`Velg_Gokart_Ring5.SLDPRT`) addressing the identified stress-concentration zones and structural weakness documented during fractography.',
      id: 'Merekonstruksi geometri velg yang rusak dan menyusun model desain ulang (`Velg_Gokart_Ring5.SLDPRT`) untuk memperbaiki zona konsentrasi tegangan serta kelemahan struktural hasil temuan fraktografi.'
    },
    analysis: {
      en: 'Executed macro-fractography inspection, OES spectrometry chemical composition testing, Micro-Vickers hardness evaluation (measured 57.8 HV), and annotated optical metallography to correlate microstructural features with the observed crack initiation and fracture path.',
      id: 'Melakukan inspeksi makro-fraktografi, uji komposisi kimia spektrometri OES, pengujian kekerasan Micro-Vickers (terukur 57,8 HV), serta pengamatan metalografi optik beranotasi untuk mengaitkan struktur mikro dengan awal retak dan arah patahan.'
    },
    results: {
      en: 'Delivered a complete ISO 5807 investigative workflow, annotated metallography documentation, hardness baseline (57.8 HV), and SolidWorks redesign part ready for comparative structural review.',
      id: 'Menghasilkan dokumentasi investigasi lengkap sesuai ISO 5807, citra metalografi beranotasi, baseline kekerasan (57,8 HV), dan file desain ulang SOLIDWORKS yang siap untuk evaluasi struktur lanjutan.'
    },
    gallery: [
      {
        src: './assets/img/gokart-metallography.jpg',
        caption: {
          en: 'Annotated optical metallography micrograph documenting internal microstructural features.',
          id: 'Mikrograf metalografi optik beranotasi yang mendokumentasikan fitur struktur mikro internal.'
        }
      },
      {
        src: './assets/img/gokart-fracture.jpg',
        caption: {
          en: 'Macro-fractography documentation of the failed Ring-5 Go-Kart wheel rim section.',
          id: 'Dokumentasi makro-fraktografi pada area patahan velg Go-Kart Ring-5.'
        }
      },
      {
        src: './assets/img/gokart-vickers.jpg',
        caption: {
          en: 'Micro-Vickers hardness indentation test setup and measurement (57.8 HV).',
          id: 'Pengujian dan pengukuran kekerasan Micro-Vickers (57,8 HV).'
        }
      },
      {
        src: './assets/img/gokart-spectro.jpg',
        caption: {
          en: 'OES spectrometry setup for elemental chemical composition verification.',
          id: 'Pengujian spektrometri OES untuk verifikasi komposisi kimia unsur material.'
        }
      },
      {
        src: './assets/img/gokart-flowchart.jpg',
        caption: {
          en: 'ISO 5807 failure-analysis methodology flowchart governing the lab investigation.',
          id: 'Diagram alir metodologi analisis kegagalan berstandar ISO 5807.'
        }
      }
    ]
  },

  {
    slug: 'reverse-engineering',
    year: '2026',
    status: 'completed',
    category: { en: 'Reverse Engineering · Additive Mfg', id: 'Reverse Engineering · Cetak 3D' },
    badge: { en: '3D Scan → CAD → Print', id: 'Scan 3D → CAD → Cetak' },
    title: {
      en: 'Reverse Engineering: Torsion Rig & 7-Part Mechanism',
      id: 'Reverse Engineering: Mesin Uji Torsi & Mekanisme 7 Komponen'
    },
    tagline: {
      en: 'Dual-scope RE study combining FFMP system architecture with Revopoint 3D scan → SolidWorks → FDM reconstruction.',
      id: 'Studi RE dua skala yang memadukan arsitektur FFMP dengan rekonstruksi Scan 3D Revopoint → SolidWorks → FDM.'
    },
    coverImage: null,
    hasLive3dCover: false,
    hasOngoingPlaceholder: false,
    cadModelId: null,
    skillIds: [
      'solidworks',
      'gdt-drafting',
      '3d-scanning',
      'geomagic-mesh',
      'fdm-3d-printing',
      'ffmp-architecture',
      'bom-project-mgmt'
    ],
    tools: ['Revopoint 3D Scanner', 'Geomagic / MeshLab', 'SOLIDWORKS', 'FDM 3D Printing', 'FFMP Matrix'],
    metrics: [
      { label: { en: 'Kasus Besar', id: 'Kasus Besar' }, value: 'PLA/ABS Torsion Rig' },
      { label: { en: 'Kasus Kecil', id: 'Kasus Kecil' }, value: 'Joyko CT-588 (7 parts)' },
      { label: { en: 'Methodology', id: 'Metodologi' }, value: 'FFMP + Indented BOM' },
      { label: { en: 'Live 3D STL', id: 'Model STL Live' }, value: 'take-up-gear.stl' }
    ],
    problem: {
      en: 'Legacy products and test rigs often lack native CAD documentation. Two reverse-engineering scopes were executed: (1) architecting a PLA/ABS 3D-printed specimen torsion testing machine, and (2) reconstructing a 7-component Joyko CT-588 correction-tape gear mechanism.',
      id: 'Produk dan alat uji eksisting sering kali tidak memiliki dokumen CAD asli. Dua cakupan rekayasa ulang dijalankan: (1) perancangan arsitektur mesin uji torsi spesimen cetak 3D PLA/ABS, dan (2) rekonstruksi mekanisme roda gigi Joyko CT-588 yang terdiri dari 7 komponen.'
    },
    constraints: {
      en: 'Preserve mating tolerances across the 7 interlocking plastic parts; establish clean hierarchical breakdowns (Tree Diagram & Indented BOM); validate reconstructed geometry physically through FDM 3D printing.',
      id: 'Menjaga toleransi pasangan antar 7 komponen plastik yang saling mengait; menyusun dekomposisi hierarkis (Diagram Pohon & Indented BOM); memvalidasi geometri hasil rekonstruksi melalui cetak 3D FDM.'
    },
    design: {
      en: 'Kasus Besar delivered a system Tree Diagram, Indented BOM, and Function-Feature-Material-Process (FFMP) Matrix covering both the Drive and Reaction/Torque-Sensing sub-assemblies. Kasus Kecil captured all 7 Joyko CT-588 components via Revopoint 3D Scanner, repaired meshes in Geomagic/MeshLab, and rebuilt clean parametric SOLIDWORKS parts.',
      id: 'Kasus Besar menghasilkan Diagram Pohon sistem, Indented BOM, serta Matriks FFMP (Function-Feature-Material-Process) untuk sub-assembly Penggerak dan Reaksi/Sensor Torsi. Kasus Kecil memindai seluruh 7 komponen Joyko CT-588 menggunakan Revopoint 3D Scanner, memperbaiki mesh di Geomagic/MeshLab, dan memodelkan ulang part parametrik di SOLIDWORKS.'
    },
    analysis: {
      en: 'Cross-checked mesh-to-CAD deviation during parametric reconstruction, mapped manufacturing processes per feature via FFMP, and verified gear meshing/take-up geometry prior to FDM prototyping. Inspect the actual reconstructed `take-up-gear.stl` mesh inside the 3D CAD Studio below.',
      id: 'Memeriksa deviasi mesh ke CAD selama rekonstruksi parametrik, memetakan proses manufaktur tiap fitur lewat matriks FFMP, dan memverifikasi geometri roda gigi take-up sebelum pencetakan FDM. Anda dapat memutar mesh asli `take-up-gear.stl` di Studio CAD 3D di bawah.'
    },
    results: {
      en: 'Successfully validated the end-to-end 3D Scan → Mesh Repair → SolidWorks CAD → FDM 3D Printing pipeline on the 7-part tape mechanism, alongside complete FFMP and Indented BOM architecture for the torsion testing machine.',
      id: 'Berhasil memvalidasi alur kerja menyeluruh Scan 3D → Perbaikan Mesh → CAD SOLIDWORKS → Cetak 3D FDM pada mekanisme pita 7 komponen, sekaligus menyelesaikan arsitektur FFMP dan Indented BOM mesin uji torsi.'
    },
    gallery: []
  },

  {
    slug: 'pid-egg-incubator',
    year: '2026',
    status: 'completed',
    category: { en: 'Mechatronics · Embedded Control', id: 'Mekatronika · Sistem Kontrol' },
    badge: { en: 'Arduino Timer2 PID', id: 'Arduino Timer2 PID' },
    title: {
      en: 'PID Egg Incubator Controller & Enclosures',
      id: 'Kontroler Inkubator Telur PID & Casing 3D'
    },
    tagline: {
      en: 'Non-blocking Timer2 AC phase-angle dimmer, SHT31-D telemetry, MOSFET fan PWM, and custom FDM enclosures.',
      id: 'Dimmer fase AC Timer2 non-blocking, telemetri SHT31-D, kipas PWM MOSFET, serta casing FDM kustom.'
    },
    coverImage: './assets/img/pid-wiring.jpg',
    hasLive3dCover: false,
    hasOngoingPlaceholder: false,
    cadModelId: 'inkubator-assy-v3',
    skillIds: [
      'solidworks',
      'dfm-assembly',
      'fdm-3d-printing',
      'arduino-pid',
      'sensors-wiring',
      'bom-project-mgmt'
    ],
    tools: ['Arduino UNO R3', 'SHT31-D (I2C 0x44)', 'RobotDyn TRIAC', 'SOLIDWORKS', 'FDM 3D Printing'],
    metrics: [
      { label: { en: 'Target Temp.', id: 'Suhu Target' }, value: '37.5 °C' },
      { label: { en: 'AC Control', id: 'Kontrol AC' }, value: 'Timer2 (8,000 µs blank)' },
      { label: { en: 'PID Start Gains', id: 'Gain Awal PID' }, value: 'Kp 35–55 / Ki 0.5–1.5 / Kd 15–35' },
      { label: { en: 'Live 3D STLs', id: 'STL 3D Aktif' }, value: '2 Enclosures' }
    ],
    problem: {
      en: 'Maintaining a steady 37.5 °C incubation environment with a 60 W AC incandescent lamp requires smooth phase-angle dimming without blocking the microcontroller or interfering with PWM fan speed control.',
      id: 'Menjaga suhu inkubasi stabil pada 37,5 °C menggunakan lampu pijar AC 60 W membutuhkan peredupan sudut fase yang halus tanpa memblokir mikrokontroler maupun mengganggu kontrol PWM kipas.'
    },
    constraints: {
      en: 'Eliminate Timer1 interrupt conflict with Pin D9 IRF520 MOSFET PWM fan; isolate AC dimmer logic from sensor polling; package the Arduino UNO R3 and HMI panel into compact, 3D-printable housings with clean port and umbilical access.',
      id: 'Menghilangkan konflik interupsi Timer1 terhadap kipas PWM MOSFET IRF520 di Pin D9; memisahkan logika dimmer AC dari pembacaan sensor; mengemas Arduino UNO R3 serta panel HMI ke dalam casing cetak 3D yang ringkas dengan akses port dan kabel rapi.'
    },
    design: {
      en: 'Integrated an Arduino UNO R3 with an SHT31-D I2C sensor (`0x44`), Chiyoda 60 W AC lamp driven by a RobotDyn TRIAC dimmer, 16×2 I2C LCD, and 4×4 membrane keypad. Modeled two dedicated FDM enclosures available in the 3D Studio: `arduino-case.stl` (66.04 × 50.80 mm bosses, USB-B & barrel cutouts) and `console-panel.stl` (~66 × 18 mm LCD cutout + keypad recess).',
      id: 'Mengintegrasikan Arduino UNO R3 dengan sensor I2C SHT31-D (`0x44`), lampu AC Chiyoda 60 W melalui dimmer TRIAC RobotDyn, LCD 16×2 I2C, serta keypad membran 4×4. Merancang dua casing FDM khusus yang dapat dilihat di Studio 3D: `arduino-case.stl` (dudukan 66,04 × 50,80 mm, bukaan USB-B & DC jack) dan `console-panel.stl` (cutout LCD ±66 × 18 mm + area keypad).'
    },
    analysis: {
      en: 'Implemented Hardware Timer2 non-blocking phase-angle firing with an 8,000 µs blanking window and 50% dimming floor, freeing Timer1 for Pin D9 MOSFET PWM fan control. Open-loop characterization revealed a 44.29 °C → 48.00 °C excursion, diagnosing heater overpower and informing recommended closed-loop starting gains (Kp 35–55, Ki 0.5–1.5, Kd 15–35).',
      id: 'Menerapkan penyalaan sudut fase non-blocking berbasis Hardware Timer2 dengan blanking window 8.000 µs dan batas bawah 50%, sehingga Timer1 bebas untuk PWM kipas MOSFET di Pin D9. Pengujian open-loop menunjukkan lonjakan 44,29 °C → 48,00 °C yang mengidentifikasi daya pemanas berlebih serta menentukan rekomendasi gain awal closed-loop (Kp 35–55, Ki 0,5–1,5, Kd 15–35).'
    },
    results: {
      en: 'Completed electrical wiring documentation, diagnostic firmware characterization, and two print-ready 3D enclosures (`arduino-case.stl` and `console-panel.stl`) viewable live in the interactive CAD viewport.',
      id: 'Menyelesaikan dokumentasi wiring elektrikal, karakterisasi firmware diagnostik, serta dua casing cetak 3D (`arduino-case.stl` dan `console-panel.stl`) yang dapat diperiksa langsung pada viewport CAD interaktif.'
    },
    gallery: [
      {
        src: './assets/img/pid-wiring.jpg',
        caption: {
          en: 'System wiring diagram connecting Arduino UNO R3, SHT31-D, RobotDyn TRIAC, IRF520 fan MOSFET, LCD 16×2 & keypad.',
          id: 'Diagram pengkabelan sistem Arduino UNO R3, SHT31-D, TRIAC RobotDyn, MOSFET kipas IRF520, LCD 16×2 & keypad.'
        }
      },
      {
        src: './assets/img/pid-cad-preview.png',
        caption: {
          en: 'CAD preview of the custom 3D-printable Arduino UNO R3 enclosure and front control console.',
          id: 'Pratinjau CAD casing Arduino UNO R3 dan konsol panel depan siap cetak 3D.'
        }
      }
    ]
  },

  {
    slug: 'cae-prosthetic-blade',
    year: '2026',
    status: 'in-progress',
    category: { en: 'CAE · Composite Mechanics', id: 'CAE · Mekanika Komposit' },
    badge: { en: 'IN PROGRESS', id: 'SEDANG BERJALAN' },
    title: {
      en: 'CFRP Prosthetic Running Blade (Class T61)',
      id: 'Kaki Palsu Lari Komposit CFRP (Kelas T61)'
    },
    tagline: {
      en: 'Ongoing orthotropic composite FEA study evaluating ISO 10328 load angles and J- vs C-shaped blade biomechanics.',
      id: 'Studi FEA komposit ortotropik yang sedang berjalan untuk mengevaluasi beban ISO 10328 dan biomekanika blade bentuk J vs C.'
    },
    coverImage: null,
    hasLive3dCover: false,
    hasOngoingPlaceholder: true,
    cadModelId: null,
    skillIds: ['solidworks', 'surface-sheetmetal', 'fea-simulation', 'failure-analysis', 'engineering-calc'],
    tools: ['SOLIDWORKS', 'Orthotropic CFRP', 'ISO 10328', 'IPC Rule 6.13', 'CLT / Tsai-Hill & Tsai-Wu'],
    metrics: [
      { label: { en: 'Classification', id: 'Klasifikasi' }, value: 'Class T61' },
      { label: { en: 'Load Angles', id: 'Sudut Beban' }, value: '-15° / +20° (ISO 10328)' },
      { label: { en: 'Failure Criteria', id: 'Kriteria Kegagalan' }, value: 'Tsai-Hill / Tsai-Wu' },
      { label: { en: 'Status', id: 'Status' }, value: 'In Progress (2026)' }
    ],
    ongoingPlaceholder: {
      en: 'Active Study — Final FEA stress contour plots, laminate ply-sequence optimization tables, and safety-factor validation results will be published here once simulation convergence and post-processing conclude.',
      id: 'Studi Aktif — Plot kontur tegangan FEA akhir, tabel optimasi urutan lapisan laminat, dan hasil validasi faktor keamanan akan ditambahkan di sini setelah konvergensi simulasi dan pasca-proses selesai.'
    },
    problem: {
      en: 'Para-athletic running blades must deliver predictable elastic energy return while complying with structural strength limits and strict competitive geometry rules for Class T61 bilateral/unilateral amputees.',
      id: 'Running blade atletik harus menghasilkan pengembalian energi elastis yang terukur sekaligus mematuhi batas kekuatan struktur dan regulasi geometri kompetisi untuk kelas T61.'
    },
    constraints: {
      en: 'Adhere to ISO 10328 structural load angles (-15° heel-strike and +20° toe-off) and IPC World Para Athletics Rule 6.13 maximum allowable standing height (MASH) constraints.',
      id: 'Mematuhi sudut pembebanan struktural ISO 10328 (-15° heel-strike dan +20° toe-off) serta batasan tinggi maksimum berdiri (MASH) pada Aturan 6.13 IPC World Para Athletics.'
    },
    design: {
      en: 'Comparing J-shaped versus C-shaped cantilever blade profiles modeled as orthotropic carbon-fiber-reinforced polymer (CFRP) laminates in CAD to examine stiffness distribution, ground-contact curve, and attachment-zone transitions.',
      id: 'Membandingkan profil blade kantilever berbentuk J dan C yang dimodelkan sebagai laminat polimer diperkuat serat karbon (CFRP) ortotropik di CAD untuk mengevaluasi distribusi kekakuan, lengkungan kontak tanah, dan transisi zona dudukan.'
    },
    analysis: {
      en: 'Analytical framework applies Classical Lamination Theory (CLT) alongside Tsai-Hill and Tsai-Wu composite failure criteria under ISO 10328 static loading orientations (-15° and +20°). Full numerical FEA convergence is currently underway.',
      id: 'Kerangka analisis menerapkan Classical Lamination Theory (CLT) bersama kriteria kegagalan komposit Tsai-Hill dan Tsai-Wu pada orientasi beban statis ISO 10328 (-15° dan +20°). Konvergensi simulasi FEA numerik penuh sedang dikerjakan.'
    },
    results: {
      en: 'Literature review, regulatory constraint mapping (IPC Rule 6.13 MASH), load-case definition (ISO 10328), and composite theory setup are complete. Quantitative FEA outputs and laminate comparisons remain pending.',
      id: 'Kajian literatur, pemetaan regulasi (IPC Rule 6.13 MASH), definisi kasus beban (ISO 10328), dan penyusunan teori komposit telah selesai. Keluaran kuantitatif FEA dan perbandingan laminat masih dalam proses.'
    },
    gallery: []
  }
];

export const SUPPORTING_PROJECTS = [
  {
    slug: 'crimping-pliers',
    year: '2025',
    status: 'completed',
    category: { en: 'Design Project 1 · CAD', id: 'Proyek Perancangan 1 · CAD' },
    title: {
      en: 'Crimping Pliers & Wire Stripper Assembly',
      id: 'Assembly Tang Crimping & Pengupas Kabel'
    },
    summary: {
      en: 'Multi-part SOLIDWORKS assembly, 2D fabrication drawings, and forging material/process identification for ergonomic hand-tool jaws and linkage.',
      id: 'Assembly SOLIDWORKS multi-part, gambar kerja 2D, serta identifikasi material dan proses tempa untuk rahang serta lengan perkakas tangan ergonomis.'
    },
    coverImage: './assets/img/crimping-jaw.jpg',
    cadModelId: null,
    skillIds: ['solidworks', 'gdt-drafting', 'dfm-assembly'],
    tools: ['SOLIDWORKS', '2D Drafting', 'Forging Process Study']
  },
  {
    slug: 'soapbox-steering',
    year: '2024',
    status: 'completed',
    category: { en: 'Vehicle Mechanism · CAD', id: 'Mekanisme Kendaraan · CAD' },
    title: {
      en: 'SOAPBOX 24 Ackermann Steering System',
      id: 'Sistem Kemudi Ackermann SOAPBOX 24'
    },
    summary: {
      en: 'Parametric SOLIDWORKS modeling of Ackermann steering geometry, knuckle brackets, tie rods, and rod-end assemblies for a gravity soapbox racer.',
      id: 'Pemodelan parametrik SOLIDWORKS untuk geometri kemudi Ackermann, knuckle bracket, tie rod, dan assembly rod-end pada kendaraan soapbox.'
    },
    coverImage: null,
    cadModelId: null,
    skillIds: ['solidworks', 'gdt-drafting', 'dfm-assembly', 'engineering-calc'],
    tools: ['SOLIDWORKS', 'Ackermann Geometry', 'Assembly Mates']
  },
  {
    slug: 'pkm-pellet-machine',
    year: '2025',
    status: 'completed',
    category: { en: 'PKM Proposal · Agrotech', id: 'Proposal PKM · Agroteknologi' },
    title: {
      en: 'Fermented Fish Feed Pellet Mixer-Extruder',
      id: 'Mesin Mixer-Ekstruder Pelet Pakan Ikan Fermentasi'
    },
    summary: {
      en: 'PKM 2025/2026 concept design integrating mixing and extrusion for fermented rice-bran and banana-stem fish feed pellets, including capacity sizing and BOM.',
      id: 'Desain konsep PKM 2025/2026 yang memadukan pencampuran dan ekstrusi pakan ikan berbahan dedak padi & batang pisang fermentasi, lengkap dengan sizing kapasitas dan BOM.'
    },
    coverImage: null,
    cadModelId: null,
    skillIds: ['solidworks', 'dfm-assembly', 'engineering-calc', 'bom-project-mgmt'],
    tools: ['SOLIDWORKS', 'Concept Engineering', 'BOM Planning']
  },
  {
    slug: 'aslab-3d-turntable',
    year: '2026',
    status: 'completed',
    category: { en: 'ASLAB 3D Printing · Lab Support', id: 'ASLAB 3D Printing · Dukungan Lab' },
    title: {
      en: 'Revopoint POP3 Turntable & SKPI CAD Support',
      id: 'Turntable Revopoint POP3 & Dukungan SKPI CAD'
    },
    summary: {
      en: 'FDM-printed inner/outer rotary rings for the lab 3D scanner turntable, mass-production filament planning, and SKPI assistantship (CSWA-MD & CSWPA-Sheet Metal).',
      id: 'Cincin dalam/luar cetak FDM untuk turntable pemindai 3D laboratorium, perencanaan filamen produksi massal, dan pendampingan SKPI (CSWA-MD & CSWPA-Sheet Metal).'
    },
    coverImage: null,
    cadModelId: null,
    skillIds: [
      'solidworks',
      'dfm-assembly',
      'surface-sheetmetal',
      '3d-scanning',
      'geomagic-mesh',
      'fdm-3d-printing',
      'bom-project-mgmt'
    ],
    tools: ['Revopoint POP3', 'FDM 3D Printing', 'SKPI CAD Mentoring']
  }
];

export const CAD_MODELS = [
  {
    id: 'eco-crush-assy',
    url: './assets/models/eco-crush-assy.stl',
    relatedProjectSlug: 'eco-crush',
    label: { en: 'Eco-Crush Assy', id: 'Assy Eco-Crush' },
    title: { en: 'Eco-Crush Bottle & Can Crusher Assembly', id: 'Assembly Mesin Press Eco-Crush' },
    description: {
      en: 'Full SOLIDWORKS mechanical assembly of the manual lever-press crusher (`Assem Press Botol`) designed to cut 240 ml–1.5 L plastic bottle & metal can volume by ~80%. Top 20 / Rank 14 ISC 2026 Tool Design.',
      id: 'Assembly mekanis SOLIDWORKS lengkap alat pengepres tuas manual (`Assem Press Botol`) untuk mereduksi volume botol plastik 240 ml–1,5 L & kaleng hingga ~80%. Top 20 / Peringkat 14 ISC 2026 Tool Design.'
    },
    sourceTag: 'SOLIDWORKS ASSEMBLY → STL',
    defaultColor: '#f59e0b',
    rotateX: 0,
    fileSizeKB: 2621
  },
  {
    id: 'arduino-case',
    url: './assets/models/arduino-case.stl',
    relatedProjectSlug: 'pid-egg-incubator',
    label: { en: 'Arduino Case (PID)', id: 'Casing Arduino (PID)' },
    title: { en: 'Standalone Arduino UNO R3 Case', id: 'Casing Mandiri Arduino UNO R3' },
    description: {
      en: 'Custom 3D-printable lower enclosure for the PID egg incubator controller featuring 66.04 × 50.80 mm mounting bosses, USB Type-B & barrel jack ports, and umbilical routing.',
      id: 'Casing bawah cetak 3D untuk kontroler inkubator telur PID dengan dudukan baut 66,04 × 50,80 mm, bukaan USB Type-B & DC jack, serta jalur kabel umbilical.'
    },
    sourceTag: 'DFM / FDM ENCLOSURE STL',
    defaultColor: '#38bdf8',
    rotateX: -Math.PI / 2,
    fileSizeKB: 668
  },
  {
    id: 'inkubator-assy-v3',
    url: './assets/models/inkubator-assy-v3.stl',
    relatedProjectSlug: 'pid-egg-incubator',
    label: { en: 'Incubator Assy V3', id: 'Assy Inkubator V3' },
    title: { en: 'PID Egg Incubator Full Assembly (V3)', id: 'Assembly Penuh Inkubator Telur PID (V3)' },
    description: {
      en: 'Complete V3 parametric assembly exported from STEP (`ASSEMBLY_inkubator.step`), integrating the chamber panels, aluminum/printed corner brackets, 120 mm fan, heating lamp, PSU bay, Arduino case, and front HMI console.',
      id: 'Assembly parametrik V3 lengkap hasil ekspor STEP (`ASSEMBLY_inkubator.step`), memadukan panel boks, siku sudut, kipas 120 mm, lampu pemanas, PSU, casing Arduino, dan konsol panel depan.'
    },
    sourceTag: 'CADQUERY STEP V3 → STL',
    defaultColor: '#34d399',
    rotateX: -Math.PI / 2,
    fileSizeKB: 3684
  },
  {
    id: 'velg-gokart-ring5',
    url: './assets/models/velg-gokart-ring5.stl',
    relatedProjectSlug: 'gokart-failure-analysis',
    label: { en: 'Go-Kart Rim R5', id: 'Velg Go-Kart R5' },
    title: { en: 'Ring-5 Go-Kart Wheel Rim (MecAgent CAD)', id: 'Velg Go-Kart Ring 5 (MecAgent CAD)' },
    description: {
      en: 'Parametric SOLIDWORKS redesign of the Ring-5 Go-Kart wheel rim created with MecAgent CAD workflow following the ISO 5807 metallurgical failure investigation.',
      id: 'Pemodelan ulang parametrik SOLIDWORKS velg Go-Kart Ring 5 menggunakan alur MecAgent CAD sebagai tindak lanjut investigasi kegagalan metalurgi ISO 5807.'
    },
    sourceTag: 'SOLIDWORKS MECAGENT → STL',
    defaultColor: '#cbd5e1',
    rotateX: 0,
    fileSizeKB: 460
  }
];
