/**
 * Verified profile data for Billy Christopher Zavellin.
 * All certificate IDs, awards, skills, and timeline entries reflect factual records.
 * Every skill.projectIds entry matches an exact slug in js/data/projects.js.
 */

export const PROFILE_DATA = {
  heroMetrics: [
    {
      value: '7×',
      label: { en: 'SOLIDWORKS Certs', id: 'Sertifikasi SOLIDWORKS' },
      sub: { en: 'Incl. CSWP-MD', id: 'Termasuk CSWP-MD' }
    },
    {
      value: 'Top 20',
      label: { en: 'ISC 2026 Finalist', id: 'Finalis ISC 2026' },
      sub: { en: 'Tool Design (Rank 14)', id: 'Tool Design (Peringkat 14)' }
    },
    {
      value: '5+',
      label: { en: 'Core Case Studies', id: 'Studi Kasus Utama' },
      sub: { en: '4 Live 3D .STL Models', id: '4 Model 3D .STL Aktif' }
    },
    {
      value: '2026',
      label: { en: 'HMJTM Chair & FABLAB', id: 'Ketua HMJTM & FABLAB' },
      sub: { en: 'GPA 3.36 · D-IV TPKM', id: 'IPK 3,36 · D-IV TPKM' }
    }
  ],

  certifications: [
    {
      id: 'cswp-md',
      code: 'CSWP-MD',
      name: {
        en: 'Certified SOLIDWORKS Professional — Mechanical Design',
        id: 'Certified SOLIDWORKS Professional — Desain Mekanik'
      },
      credentialId: 'C-JSQYPFZ9VR',
      tier: 'professional',
      issuer: 'Dassault Systèmes',
      scope: { en: 'Multi-body parts, assemblies & configurations', id: 'Part multi-body, assembly & konfigurasi kompleks' },
      verifyUrl: 'https://3dexperience.virtualtester.com/'
    },
    {
      id: 'cswa-md',
      code: 'CSWA-MD',
      name: {
        en: 'Certified SOLIDWORKS Associate — Mechanical Design',
        id: 'Certified SOLIDWORKS Associate — Desain Mekanik'
      },
      credentialId: 'C-MLP69H32NW',
      tier: 'associate',
      issuer: 'Dassault Systèmes',
      scope: { en: 'Core parametric modeling & assembly drafting', id: 'Pemodelan parametrik dasar & gambar assembly' },
      verifyUrl: 'https://3dexperience.virtualtester.com/'
    },
    {
      id: 'cswa-s',
      code: 'CSWA-S',
      name: {
        en: 'Certified SOLIDWORKS Associate — Simulation',
        id: 'Certified SOLIDWORKS Associate — Simulasi (FEA)'
      },
      credentialId: 'C-E296DVH5NF',
      tier: 'associate',
      issuer: 'Dassault Systèmes',
      scope: { en: 'Linear static FEA, meshing & safety factor', id: 'FEA statis linier, meshing & faktor keamanan' },
      verifyUrl: 'https://3dexperience.virtualtester.com/'
    },
    {
      id: 'cswa-am',
      code: 'CSWA-AM',
      name: {
        en: 'Certified SOLIDWORKS Associate — Additive Manufacturing',
        id: 'Certified SOLIDWORKS Associate — Manufaktur Aditif'
      },
      credentialId: 'C-J3VCLDX4Z6',
      tier: 'associate',
      issuer: 'Dassault Systèmes',
      scope: { en: 'FDM process fundamentals & DfAM guidelines', id: 'Fundamental proses FDM & panduan DfAM' },
      verifyUrl: 'https://3dexperience.virtualtester.com/'
    },
    {
      id: 'cswa-e',
      code: 'CSWA-E',
      name: {
        en: 'Certified SOLIDWORKS Associate — Electrical',
        id: 'Certified SOLIDWORKS Associate — Elektrikal'
      },
      credentialId: 'C-YZTXBJ93G2',
      tier: 'associate',
      issuer: 'Dassault Systèmes',
      scope: { en: 'Electrical schematics & cabinet documentation', id: 'Skematik elektrikal & dokumentasi panel' },
      verifyUrl: 'https://3dexperience.virtualtester.com/'
    },
    {
      id: 'cswa-sustainability',
      code: 'CSWA-Sustainability',
      name: {
        en: 'Certified SOLIDWORKS Associate — Sustainability',
        id: 'Certified SOLIDWORKS Associate — Sustainability'
      },
      credentialId: 'C-6BV548YTPZ',
      tier: 'associate',
      issuer: 'Dassault Systèmes',
      scope: { en: 'Life-cycle assessment & material impact', id: 'Penilaian siklus hidup & dampak material' },
      verifyUrl: 'https://3dexperience.virtualtester.com/'
    },
    {
      id: 'cswa-xmold',
      code: 'CSWA-xMold',
      name: {
        en: 'Certified SOLIDWORKS Associate — xMold',
        id: 'Certified SOLIDWORKS Associate — xMold'
      },
      credentialId: 'C-62Q53W8UVD',
      tier: 'associate',
      issuer: 'Dassault Systèmes',
      scope: { en: 'Injection mold cavity & core workflow', id: 'Alur kerja cavity & core cetakan injeksi' },
      verifyUrl: 'https://3dexperience.virtualtester.com/'
    },
    {
      id: 'isc-2026-tool-design',
      code: 'ISC 2026 — Top 20',
      name: {
        en: 'ISC 2026 Top 20 Finalist — Tool Design (Rank 14)',
        id: 'Finalis Top 20 ISC 2026 — Tool Design (Peringkat 14)'
      },
      credentialId: '9101/UN50/A.A1/E/KM/2026',
      tier: 'award',
      issuer: 'Universitas Bangka Belitung (International Student Competition 2026)',
      scope: { en: 'Eco-Crush manual waste crusher tool design', id: 'Desain perkakas Eco-Crush pengepres sampah manual' },
      verifyUrl: ''
    }
  ],

  skillGroups: [
    {
      id: 'cad',
      title: { en: 'CAD & Mechanical Design', id: 'CAD & Desain Mekanik' },
      skills: [
        {
          id: 'solidworks',
          name: { en: 'SOLIDWORKS (CSWP-MD), AutoCAD & Inventor', id: 'SOLIDWORKS (CSWP-MD), AutoCAD & Inventor' },
          level: { en: 'Certified Pro', id: 'Tersertifikasi Pro' },
          projectIds: [
            'eco-crush',
            'gokart-failure-analysis',
            'reverse-engineering',
            'pid-egg-incubator',
            'cae-prosthetic-blade',
            'crimping-pliers',
            'aslab-3d-turntable'
          ]
        },
        {
          id: 'gdt-drafting',
          name: { en: 'GD&T & 2D Technical Drawings', id: 'GD&T & Gambar Teknik 2D' },
          level: { en: 'Proficient', id: 'Mahir' },
          projectIds: ['eco-crush', 'reverse-engineering', 'crimping-pliers']
        },
        {
          id: 'dfm-assembly',
          name: { en: 'DFM/DFMA & Pahl-Beitz / Ullman', id: 'DFM/DFMA & Pahl-Beitz / Ullman' },
          level: { en: 'Proficient', id: 'Mahir' },
          projectIds: [
            'eco-crush',
            'pid-egg-incubator',
            'crimping-pliers',
            'soapbox-manufacturing',
            'aslab-3d-turntable'
          ]
        },
        {
          id: 'surface-sheetmetal',
          name: { en: 'Surface & Sheet Metal Modeling', id: 'Surface & Sheet Metal' },
          level: { en: 'Intermediate', id: 'Menengah' },
          projectIds: ['eco-crush', 'cae-prosthetic-blade', 'aslab-3d-turntable']
        }
      ]
    },
    {
      id: 'analysis',
      title: { en: 'Engineering Analysis & Materials', id: 'Analisis Rekayasa & Material' },
      skills: [
        {
          id: 'fea-simulation',
          name: { en: 'FEA / Structural Simulation (CSWA-S)', id: 'FEA / Simulasi Struktur (CSWA-S)' },
          level: { en: 'Certified', id: 'Tersertifikasi' },
          projectIds: ['eco-crush', 'cae-prosthetic-blade']
        },
        {
          id: 'failure-analysis',
          name: { en: 'Failure Analysis & ISO 5807 Workflow', id: 'Analisis Kegagalan & Alur ISO 5807' },
          level: { en: 'Applied', id: 'Terapan' },
          projectIds: ['gokart-failure-analysis', 'cae-prosthetic-blade']
        },
        {
          id: 'metallography',
          name: { en: 'Metallography, OES & Micro-Vickers', id: 'Metalografi, OES & Micro-Vickers' },
          level: { en: 'Applied', id: 'Terapan' },
          projectIds: ['gokart-failure-analysis']
        },
        {
          id: 'engineering-calc',
          name: { en: 'Yield Sizing, MATLAB & Mathcad Prime', id: 'Sizing Luluh, MATLAB & Mathcad Prime' },
          level: { en: 'Proficient', id: 'Mahir' },
          projectIds: [
            'eco-crush',
            'gokart-failure-analysis',
            'cae-prosthetic-blade'
          ]
        }
      ]
    },
    {
      id: 'reverse-eng',
      title: { en: 'Reverse Engineering & Additive Mfg', id: 'Reverse Engineering & Cetak 3D' },
      skills: [
        {
          id: '3d-scanning',
          name: { en: '3D Scanning (Revopoint POP3)', id: 'Pemindaian 3D (Revopoint POP3)' },
          level: { en: 'Lab Assistant', id: 'Asisten Lab' },
          projectIds: ['reverse-engineering', 'aslab-3d-turntable']
        },
        {
          id: 'geomagic-mesh',
          name: { en: 'Mesh Repair (Geomagic / MeshLab)', id: 'Perbaikan Mesh (Geomagic / MeshLab)' },
          level: { en: 'Applied', id: 'Terapan' },
          projectIds: ['reverse-engineering', 'aslab-3d-turntable']
        },
        {
          id: 'fdm-3d-printing',
          name: { en: 'FDM 3D Printing & DfAM (CSWA-AM)', id: 'Cetak 3D FDM & DfAM (CSWA-AM)' },
          level: { en: 'Certified', id: 'Tersertifikasi' },
          projectIds: ['reverse-engineering', 'pid-egg-incubator', 'aslab-3d-turntable']
        },
        {
          id: 'ffmp-architecture',
          name: { en: 'FFMP Matrix & Indented BOM', id: 'Matriks FFMP & Indented BOM' },
          level: { en: 'Applied', id: 'Terapan' },
          projectIds: ['reverse-engineering']
        }
      ]
    },
    {
      id: 'mechatronics',
      title: { en: 'Mechatronics & Control', id: 'Mekatronika & Kontrol' },
      skills: [
        {
          id: 'arduino-pid',
          name: { en: 'Arduino Timer2 PID & Python Post-Proc.', id: 'Arduino Timer2 PID & Python Post-Proc.' },
          level: { en: 'Applied', id: 'Terapan' },
          projectIds: ['pid-egg-incubator']
        },
        {
          id: 'plc-pneumatics',
          name: { en: 'PLC & Electro-Pneumatics (FluidSIM)', id: 'PLC & Elektro-Pneumatik (FluidSIM)' },
          level: { en: 'Practicum', id: 'Praktikum' },
          projectIds: []
        },
        {
          id: 'sensors-wiring',
          name: { en: 'I2C Sensors, TRIAC & Panel Wiring', id: 'Sensor I2C, TRIAC & Wiring Panel' },
          level: { en: 'Applied', id: 'Terapan' },
          projectIds: ['pid-egg-incubator']
        }
      ]
    },
    {
      id: 'manufacturing',
      title: { en: 'Manufacturing & Project Delivery', id: 'Manufaktur & Manajemen Proyek' },
      skills: [
        {
          id: 'cnc-gcode',
          name: { en: 'CNC, G-Code (CIMCO Edit) & Gearbox/FAG Bearing', id: 'CNC, G-Code (CIMCO Edit) & Gearbox/Bearing FAG' },
          level: { en: 'Practicum', id: 'Praktikum' },
          projectIds: []
        },
        {
          id: 'cam-cimatron',
          name: { en: 'CAM Programming (Cimatron)', id: 'Pemrograman CAM (Cimatron)' },
          level: { en: 'Practicum', id: 'Praktikum' },
          projectIds: []
        },
        {
          id: 'bom-project-mgmt',
          name: { en: 'BOM / BOQ & S-Curve Scheduling', id: 'BOM / BOQ & Penjadwalan S-Curve' },
          level: { en: 'Applied', id: 'Terapan' },
          projectIds: [
            'eco-crush',
            'reverse-engineering',
            'pid-egg-incubator',
            'aslab-3d-turntable'
          ]
        }
      ]
    }
  ],

  timeline: [
    {
      period: { en: 'Jun 2026 – Present', id: 'Jun 2026 – Sekarang' },
      category: { en: 'Laboratory', id: 'Laboratorium' },
      title: {
        en: 'Vice General Manager — Digital FABLAB POLBAN',
        id: 'Vice General Manager — Digital FABLAB POLBAN'
      },
      org: 'Digital FABLAB, Politeknik Negeri Bandung',
      description: {
        en: 'Manage lab subdivisions, resource allocation, mass-production FDM filament planning, and SKPI CAD certification training (CSWA-MD & CSWPA-Sheet Metal) for graduating students.',
        id: 'Mengelola sub-divisi lab, alokasi sumber daya, perencanaan filamen produksi massal FDM, dan pelatihan sertifikasi CAD SKPI (CSWA-MD & CSWPA-Sheet Metal) bagi mahasiswa tingkat akhir.'
      }
    },
    {
      period: { en: 'Jan 2026 – Dec 2026', id: 'Jan 2026 – Des 2026' },
      category: { en: 'Leadership', id: 'Kepemimpinan' },
      title: {
        en: 'Chairman — HMJTM POLBAN',
        id: 'Ketua Himpunan — HMJTM POLBAN'
      },
      org: 'HMJTM — Politeknik Negeri Bandung',
      description: {
        en: 'Directed internal departments, annual program schedules, and Mecha Expo 2026; acted as official delegate in institutional and external forums.',
        id: 'Memimpin departemen internal, jadwal program tahunan, dan Mecha Expo 2026; menjadi delegasi resmi di forum internal dan eksternal.'
      }
    },
    {
      period: { en: 'Sep 2025 – Jun 2026', id: 'Sep 2025 – Jun 2026' },
      category: { en: 'Laboratory', id: 'Laboratorium' },
      title: {
        en: 'R&D Team Member (3D Printing Focus) — Digital FABLAB',
        id: 'Anggota Tim R&D (Fokus 3D Printing) — Digital FABLAB'
      },
      org: 'Digital FABLAB, Politeknik Negeri Bandung',
      description: {
        en: 'Modeled and printed Revopoint POP3 rotary turntable rings (scanner-turntable.stl) and taught Tinkercad 3D modeling & 3D printer maintenance in Desa Ciwaruga community service.',
        id: 'Merancang dan mencetak cincin turntable Revopoint POP3 (scanner-turntable.stl) serta melatih Tinkercad dan perawatan 3D printer dalam program Pengabdian Masyarakat Desa Ciwaruga.'
      }
    },
    {
      period: { en: 'Aug 2025 – Oct 2025', id: 'Agu 2025 – Okt 2025' },
      category: { en: 'Competition', id: 'Kompetisi' },
      title: {
        en: 'Manufacturing Division Member — POLBAN Soapbox Team',
        id: 'Anggota Divisi Manufaktur — Tim Soapbox POLBAN'
      },
      org: 'Pasar Seni ITB Soapbox Race (Sabuga ITB)',
      description: {
        en: 'Assisted workshop fabrication and assembly of the team soapbox car raced at Sabuga ITB on Oct 18, 2025 (Sem. 3).',
        id: 'Membantu fabrikasi bengkel dan perakitan mobil soapbox tim yang berlomba di Sabuga ITB pada 18 Okt 2025 (Sem. 3).'
      }
    },
    {
      period: { en: 'Jan 2025 – Dec 2026', id: 'Jan 2025 – Des 2026' },
      category: { en: 'Governance', id: 'Organisasi' },
      title: {
        en: 'Staff, BUU Commission — MPM Kema POLBAN',
        id: 'Staf Komisi BUU — MPM Kema POLBAN'
      },
      org: 'Majelis Perwakilan Mahasiswa (MPM Kema) POLBAN',
      description: {
        en: 'Gathered student feedback on campus facilities and policies and coordinated communication across student activity units (UKM).',
        id: 'Menghimpun aspirasi mahasiswa terkait fasilitas/kebijakan kampus dan mengoordinasikan komunikasi lintas UKM.'
      }
    },
    {
      period: { en: 'Aug 2024 – Aug 2028', id: 'Agu 2024 – Agu 2028' },
      category: { en: 'Education', id: 'Pendidikan' },
      title: {
        en: 'D-IV Mechanical Design & Construction Engineering (TPKM)',
        id: 'D-IV Teknik Perancangan dan Konstruksi Mesin (TPKM)'
      },
      org: 'Politeknik Negeri Bandung (POLBAN)',
      description: {
        en: 'GPA 3.36 / 4.00 (81 credits, Jul 2026 transcript). Coursework covers CAD, CAE/FEA, Failure Analysis, Reverse Engineering, CNC/CAM, Heat Transfer, Mechatronics, and Design Projects 1–2.',
        id: 'IPK 3,36 / 4,00 (81 SKS, transkrip Jul 2026). Mata kuliah mencakup CAD, CAE/FEA, Analisis Kegagalan, Reverse Engineering, CNC/CAM, Perpindahan Panas, Mekatronika, dan Proyek Perancangan 1–2.'
      }
    },
    {
      period: { en: '2025 – 2026', id: '2025 – 2026' },
      category: { en: 'Scholarship', id: 'Beasiswa' },
      title: {
        en: 'Beasiswa BENSIN Batch 5 Recipient',
        id: 'Penerima Beasiswa BENSIN Batch 5'
      },
      org: 'Ikatan Alumni Mesin (IAM POLBAN)',
      description: {
        en: 'Mechanical engineering alumni scholarship recipient at Politeknik Negeri Bandung.',
        id: 'Penerima beasiswa alumni Teknik Mesin Politeknik Negeri Bandung.'
      }
    },
    {
      period: { en: '2022 – 2026', id: '2022 – 2026' },
      category: { en: 'Outreach & Non-Profit', id: 'Edukasi & Non-Profit' },
      title: {
        en: 'LKMM-TM Speaker (2026) & Community Youth Leadership',
        id: 'Pemateri LKMM-TM (2026) & Komunitas Pemuda (Non-Profit)'
      },
      org: 'POLBAN / Brigade Community / ARISE GII',
      description: {
        en: 'Speaker at LKMM-TM POLBAN (2026); Pussenkav Regional Chairman at Brigade Community (2022–2025) and Event Staff at ARISE National GII for Jingle Wave & Tenacity (3,500+ participants, 2022–2024).',
        id: 'Pemateri LKMM-TM POLBAN (2026); Ketua Pemuda Regional Pussenkav di Brigade Community (2022–2025) dan Staf Divisi Acara ARISE National GII untuk Jingle Wave & Tenacity (3.500+ peserta, 2022–2024).'
      }
    }
  ]
};
