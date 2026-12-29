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
      label: { en: 'HMJTM POLBAN Chair', id: 'Ketua HMJTM POLBAN' },
      sub: { en: 'D-IV TPKM (2024–2028)', id: 'D-IV TPKM (2024–2028)' }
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
          name: { en: 'SOLIDWORKS (CSWP-MD)', id: 'SOLIDWORKS (CSWP-MD)' },
          level: { en: 'Certified Pro', id: 'Tersertifikasi Pro' },
          projectIds: [
            'eco-crush',
            'gokart-failure-analysis',
            'reverse-engineering',
            'pid-egg-incubator',
            'cae-prosthetic-blade',
            'crimping-pliers',
            'soapbox-steering',
            'pkm-pellet-machine',
            'aslab-3d-turntable'
          ]
        },
        {
          id: 'gdt-drafting',
          name: { en: 'GD&T & 2D Technical Drawings', id: 'GD&T & Gambar Teknik 2D' },
          level: { en: 'Proficient', id: 'Mahir' },
          projectIds: ['eco-crush', 'reverse-engineering', 'crimping-pliers', 'soapbox-steering']
        },
        {
          id: 'dfm-assembly',
          name: { en: 'DFM / Assembly Architecture', id: 'DFM / Arsitektur Assembly' },
          level: { en: 'Proficient', id: 'Mahir' },
          projectIds: [
            'eco-crush',
            'pid-egg-incubator',
            'crimping-pliers',
            'soapbox-steering',
            'pkm-pellet-machine',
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
          name: { en: 'Analytical Sizing & Yield Calculations', id: 'Perhitungan Kekuatan & Dimensi' },
          level: { en: 'Proficient', id: 'Mahir' },
          projectIds: [
            'eco-crush',
            'gokart-failure-analysis',
            'cae-prosthetic-blade',
            'soapbox-steering',
            'pkm-pellet-machine'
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
          name: { en: 'Arduino & Hardware Timer PID', id: 'Arduino & PID Timer Perangkat Keras' },
          level: { en: 'Applied', id: 'Terapan' },
          projectIds: ['pid-egg-incubator']
        },
        {
          id: 'plc-pneumatics',
          name: { en: 'PLC & Electro-Pneumatics', id: 'PLC & Elektro-Pneumatik' },
          level: { en: 'Coursework', id: 'Praktikum' },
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
          name: { en: 'CNC Turning/Milling & G-Code', id: 'CNC Bubut/Frais & G-Code' },
          level: { en: 'Coursework', id: 'Praktikum' },
          projectIds: []
        },
        {
          id: 'cam-cimatron',
          name: { en: 'CAM Programming (Cimatron)', id: 'Pemrograman CAM (Cimatron)' },
          level: { en: 'Coursework', id: 'Praktikum' },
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
            'pkm-pellet-machine',
            'aslab-3d-turntable'
          ]
        }
      ]
    }
  ],

  timeline: [
    {
      period: { en: '2026 – Present', id: '2026 – Sekarang' },
      category: { en: 'Leadership', id: 'Kepemimpinan' },
      title: {
        en: 'Chair of Mechanical Engineering Student Association (Ketua HMJTM POLBAN)',
        id: 'Ketua Himpunan Mahasiswa Jurusan Teknik Mesin (HMJTM POLBAN)'
      },
      org: 'HMJTM — Politeknik Negeri Bandung',
      description: {
        en: 'Leading association departments, strategic work programs, institutional delegate representation, and coordination of Mecha Expo 2026.',
        id: 'Memimpin departemen himpunan, mengarahkan program kerja strategis, menjadi delegasi resmi jurusan, serta mengoordinasikan Mecha Expo 2026.'
      }
    },
    {
      period: { en: '2025 – Present', id: '2025 – Sekarang' },
      category: { en: 'Laboratory', id: 'Laboratorium' },
      title: {
        en: 'Laboratory Assistant (ASLAB) — 3D Printing & SKPI CAD',
        id: 'Asisten Laboratorium (ASLAB) — 3D Printing & SKPI CAD'
      },
      org: 'Politeknik Negeri Bandung (POLBAN)',
      description: {
        en: 'Managing FDM mass-production filament planning, engineering the Revopoint POP3 rotary turntable components, and supporting SKPI CSWA-MD & CSWPA-Sheet Metal certification programs.',
        id: 'Mengelola perencanaan filamen produksi massal FDM, merancang komponen turntable pemindai 3D Revopoint POP3, serta mendukung program SKPI CSWA-MD & CSWPA-Sheet Metal.'
      }
    },
    {
      period: { en: '2024 – 2028', id: '2024 – 2028' },
      category: { en: 'Education', id: 'Pendidikan' },
      title: {
        en: 'D-IV Mechanical Design & Construction Engineering (TPKM)',
        id: 'D-IV Teknik Perancangan dan Konstruksi Mesin (TPKM)'
      },
      org: 'Politeknik Negeri Bandung (POLBAN)',
      description: {
        en: 'Core coursework spanning CAD, CAE/FEA, Failure Analysis, Reverse Engineering, CNC/CAM, Heat Transfer, Mechatronics, and Design Projects 1–2.',
        id: 'Mata kuliah inti meliputi CAD, CAE/FEA, Analisis Kegagalan, Reverse Engineering, CNC/CAM, Perpindahan Panas, Mekatronika, serta Proyek Perancangan 1–2.'
      }
    },
    {
      period: { en: '2025 – 2026', id: '2025 – 2026' },
      category: { en: 'Governance', id: 'Pengawasan' },
      title: {
        en: 'Oversight & BUU Commission Staff',
        id: 'Staf Komisi Pengawasan & BUU'
      },
      org: 'Student Representative Assembly (MPMM / MPM POLBAN)',
      description: {
        en: 'Evaluating executive student organization programs and supporting cross-UKM oversight and coordination.',
        id: 'Mengevaluasi pelaksanaan program kerja eksekutif mahasiswa serta mendukung koordinasi dan pengawasan lintas UKM.'
      }
    },
    {
      period: { en: '2025 – 2026', id: '2025 – 2026' },
      category: { en: 'Scholarship', id: 'Beasiswa' },
      title: {
        en: 'Awardee — Beasiswa BENSIN Batch 5',
        id: 'Penerima Beasiswa BENSIN Batch 5'
      },
      org: 'Ikatan Alumni Mesin (IAM POLBAN)',
      description: {
        en: 'Alumni scholarship recipient recognized for commitment to mechanical engineering initiatives and campus contribution.',
        id: 'Penerima beasiswa alumni mesin atas komitmen dalam pengembangan inisiatif teknologi rekayasa mesin dan kontribusi kampus.'
      }
    },
    {
      period: { en: '2023 – 2025', id: '2023 – 2025' },
      category: { en: 'Outreach & Events', id: 'Edukasi & Acara' },
      title: {
        en: 'Speaker (LKMM-TM) & National Event Committee (Jingle Wave & Tenacity)',
        id: 'Pemateri (LKMM-TM) & Panitia Acara Nasional (Jingle Wave & Tenacity)'
      },
      org: 'POLBAN / SMAN 25 Bandung',
      description: {
        en: 'Delivered student leadership sessions and helped plan and execute national youth programs reaching 3,000–3,500+ attendees.',
        id: 'Membawakan materi kepemimpinan mahasiswa serta terlibat dalam perencanaan dan pelaksanaan acara kepemudaan nasional dengan 3.000–3.500+ peserta.'
      }
    }
  ]
};
