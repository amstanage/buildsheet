/**
 * BuildSheet Mock Data
 * Namespace: window.BuildSheet.MockData
 *
 * Provides seed data for 8 car builds and 4 users.
 * Exports getCars() and getUsers().
 */
(function () {
  'use strict';

  window.BuildSheet = window.BuildSheet || {};

  const now = new Date().toISOString();

  // Helper — produces an ISO string offset by `daysAgo` days
  function daysAgo(days) {
    const d = new Date();
    d.setDate(d.getDate() - days);
    return d.toISOString();
  }

  // ─── Users ──────────────────────────────────────────────────────────
  function getUsers() {
    return [
      {
        id: 'user_001',
        username: 'turbo_alex',
        displayName: 'Alex',
        bio: 'Boost is life. Supra and Porsche enthusiast.',
        location: 'Los Angeles, CA',
        avatar: '',
        garageIds: ['build_001', 'build_004'],
        createdAt: daysAgo(120),
        updatedAt: now
      },
      {
        id: 'user_002',
        username: 'rotary_mike',
        displayName: 'Mike',
        bio: 'JDM or nothing. Rotary til the seals blow.',
        location: 'Portland, OR',
        avatar: '',
        garageIds: ['build_002', 'build_006'],
        createdAt: daysAgo(90),
        updatedAt: now
      },
      {
        id: 'user_003',
        username: 'track_jenny',
        displayName: 'Jenny',
        bio: "If it's not on track, what's the point?",
        location: 'Austin, TX',
        avatar: '',
        garageIds: ['build_003', 'build_007'],
        createdAt: daysAgo(60),
        updatedAt: now
      },
      {
        id: 'user_004',
        username: 'rally_dan',
        displayName: 'Dan',
        bio: 'AWD and lightweight builds. Function > form.',
        location: 'Denver, CO',
        avatar: '',
        garageIds: ['build_005', 'build_008'],
        createdAt: daysAgo(45),
        updatedAt: now
      }
    ];
  }

  // ─── Cars ───────────────────────────────────────────────────────────
  function getCars() {
    return [
      // 1 — 2020 Toyota GR Supra "MK5 Monster"
      {
        id: 'build_001',
        ownerId: 'user_001',
        year: 2020,
        make: 'Toyota',
        model: 'GR Supra',
        trim: 'A91',
        nickname: 'MK5 Monster',
        tagline: 'B58 power, built not bought',
        heroImage: '',
        gallery: [],
        stats: { horsepower: 85, torque: 82, weight: 48, handling: 78, style: 72 },
        specs: {
          hp: '520hp',
          torque: '480 lb-ft',
          weight: '3400 lbs',
          zeroToSixty: '3.4s',
          drivetrain: 'RWD',
          transmission: '8-Speed Auto'
        },
        mods: {
          engine: ['Pure Turbos Stage 2', 'Bootmod3 Stage 2+ Tune', 'CSF FMIC', 'Catless Downpipe'],
          suspension: ['KW V3 Coilovers'],
          exterior: ['Varis Carbon Hood', 'Advan GT 19"'],
          interior: ['Alcantara Wrap']
        },
        status: 'in-progress',
        featured: true,
        trending: true,
        isNew: false,
        views: 2847,
        ownerName: 'Alex',
        ownerAvatar: '',
        createdAt: daysAgo(45),
        updatedAt: daysAgo(3)
      },

      // 2 — 1995 Mazda RX-7 FD3S "Rotary Dream"
      {
        id: 'build_002',
        ownerId: 'user_002',
        year: 1995,
        make: 'Mazda',
        model: 'RX-7',
        trim: 'FD3S',
        nickname: 'Rotary Dream',
        tagline: 'Triangle power, endless soul',
        heroImage: '',
        gallery: [],
        stats: { horsepower: 70, torque: 52, weight: 58, handling: 90, style: 96 },
        specs: {
          hp: '340hp',
          torque: '250 lb-ft',
          weight: '2750 lbs',
          zeroToSixty: '4.6s',
          drivetrain: 'RWD',
          transmission: '5-Speed Manual'
        },
        mods: {
          engine: ['Garrett GTX3076R Turbo', 'Haltech Elite 2500', 'HKS Hi-Power Exhaust'],
          suspension: ['Ohlins DFV Coilovers', 'Cusco Sway Bars'],
          exterior: ['RE-Amemiya Front Bumper', 'Work Meister S1 18x9.5'],
          interior: ['Recaro SPG', 'Nardi Classic Wheel']
        },
        status: 'complete',
        featured: true,
        trending: false,
        isNew: false,
        views: 4231,
        ownerName: 'Mike',
        ownerAvatar: '',
        createdAt: daysAgo(80),
        updatedAt: daysAgo(10)
      },

      // 3 — 2023 Honda Civic Type R FL5 "Track Weapon"
      {
        id: 'build_003',
        ownerId: 'user_003',
        year: 2023,
        make: 'Honda',
        model: 'Civic Type R',
        trim: 'FL5',
        nickname: 'Track Weapon',
        tagline: 'Factory fast, aftermarket faster',
        heroImage: '',
        gallery: [],
        stats: { horsepower: 68, torque: 60, weight: 52, handling: 88, style: 70 },
        specs: {
          hp: '330hp',
          torque: '310 lb-ft',
          weight: '3100 lbs',
          zeroToSixty: '4.8s',
          drivetrain: 'FWD',
          transmission: '6-Speed Manual'
        },
        mods: {
          engine: ['PRL Cobra Cold Air Intake', 'PRL Front Pipe', 'Hondata FlashPro'],
          suspension: ['Swift Springs', 'SPC Camber Arms'],
          exterior: ['Volk ZE40 18x9.5', "J's Racing Carbon Canards"],
          interior: ['Bride Zeta IV']
        },
        status: 'in-progress',
        featured: false,
        trending: true,
        isNew: false,
        views: 1456,
        ownerName: 'Jenny',
        ownerAvatar: '',
        createdAt: daysAgo(30),
        updatedAt: daysAgo(5)
      },

      // 4 — 2019 Porsche 911 GT3 "991.2 Street Cup"
      {
        id: 'build_004',
        ownerId: 'user_001',
        year: 2019,
        make: 'Porsche',
        model: '911 GT3',
        trim: '991.2',
        nickname: '991.2 Street Cup',
        tagline: 'Flat-six symphony at 9000 RPM',
        heroImage: '',
        gallery: [],
        stats: { horsepower: 78, torque: 55, weight: 45, handling: 95, style: 88 },
        specs: {
          hp: '502hp',
          torque: '346 lb-ft',
          weight: '3153 lbs',
          zeroToSixty: '3.2s',
          drivetrain: 'RWD',
          transmission: '7-Speed PDK'
        },
        mods: {
          engine: ['Dundon Headers', 'IPD Plenum', 'Cobb Tune'],
          suspension: ['JRZ RS Pro Coilovers', 'Tarett Sway Bars'],
          exterior: ['Forgeline GS1R 19"', 'GT4 Clubsport Wing'],
          interior: ['Schroth Harness', 'Full Cage']
        },
        status: 'complete',
        featured: true,
        trending: false,
        isNew: false,
        views: 6102,
        ownerName: 'Alex',
        ownerAvatar: '',
        createdAt: daysAgo(100),
        updatedAt: daysAgo(15)
      },

      // 5 — 2015 Subaru WRX STI "Rally Replica"
      {
        id: 'build_005',
        ownerId: 'user_004',
        year: 2015,
        make: 'Subaru',
        model: 'WRX STI',
        trim: 'VA',
        nickname: 'Rally Replica',
        tagline: 'Flat-four fury, built for dirt',
        heroImage: '',
        gallery: [],
        stats: { horsepower: 72, torque: 70, weight: 55, handling: 82, style: 78 },
        specs: {
          hp: '380hp',
          torque: '370 lb-ft',
          weight: '3300 lbs',
          zeroToSixty: '4.1s',
          drivetrain: 'AWD',
          transmission: '6-Speed Manual'
        },
        mods: {
          engine: ['FP Blue Turbo', 'Cobb AccessPort Stage 3', 'ETS FMIC'],
          suspension: ['Bilstein B8', 'RCE Yellow Springs'],
          exterior: ['Method 502 17x8 Wheels', 'Rally Innovations Light Bar', 'Mud Flaps'],
          interior: ['Sparco Sprint Seats', 'Defi Gauges']
        },
        status: 'complete',
        featured: false,
        trending: false,
        isNew: true,
        views: 892,
        ownerName: 'Dan',
        ownerAvatar: '',
        createdAt: daysAgo(7),
        updatedAt: daysAgo(2)
      },

      // 6 — 1989 Nissan Skyline R32 GT-R "Godzilla"
      {
        id: 'build_006',
        ownerId: 'user_002',
        year: 1989,
        make: 'Nissan',
        model: 'Skyline GT-R',
        trim: 'R32',
        nickname: 'Godzilla',
        tagline: 'RB26 legend, time attack ready',
        heroImage: '',
        gallery: [],
        stats: { horsepower: 82, torque: 75, weight: 50, handling: 86, style: 94 },
        specs: {
          hp: '450hp',
          torque: '380 lb-ft',
          weight: '3200 lbs',
          zeroToSixty: '3.8s',
          drivetrain: 'AWD',
          transmission: '5-Speed Manual'
        },
        mods: {
          engine: ['Tomei Poncam', 'HKS GT-SS Turbos', 'Nismo 740cc Injectors', "A'PEXi Power FC"],
          suspension: ['Ohlins Road & Track', 'Nismo Tension Rods'],
          exterior: ['Nismo Z-Tune Front Bumper', 'LMGT4 17x9 Wheels'],
          interior: ['Bride GIAS II', 'Nismo 320km Cluster']
        },
        status: 'complete',
        featured: true,
        trending: true,
        isNew: false,
        views: 8934,
        ownerName: 'Mike',
        ownerAvatar: '',
        createdAt: daysAgo(85),
        updatedAt: daysAgo(1)
      },

      // 7 — 2022 BMW M3 Competition "G80 Brute"
      {
        id: 'build_007',
        ownerId: 'user_003',
        year: 2022,
        make: 'BMW',
        model: 'M3 Competition',
        trim: 'G80',
        nickname: 'G80 Brute',
        tagline: 'S58 turned to eleven',
        heroImage: '',
        gallery: [],
        stats: { horsepower: 90, torque: 88, weight: 42, handling: 75, style: 65 },
        specs: {
          hp: '580hp',
          torque: '550 lb-ft',
          weight: '3800 lbs',
          zeroToSixty: '3.1s',
          drivetrain: 'RWD',
          transmission: '6-Speed Manual (swap)'
        },
        mods: {
          engine: ['Downpipe', 'VRSF FMIC', 'BM3 Stage 2', 'Meth Injection'],
          suspension: ['KW Clubsport', 'Turner Sway Bars'],
          exterior: ['Vorsteiner Carbon Lip', 'BC Forged Wheels 19"'],
          interior: ['M Performance Alcantara']
        },
        status: 'in-progress',
        featured: false,
        trending: true,
        isNew: false,
        views: 2103,
        ownerName: 'Jenny',
        ownerAvatar: '',
        createdAt: daysAgo(20),
        updatedAt: daysAgo(4)
      },

      // 8 — 1997 Honda Civic EK "Kanjo Spirit"
      {
        id: 'build_008',
        ownerId: 'user_004',
        year: 1997,
        make: 'Honda',
        model: 'Civic',
        trim: 'EK',
        nickname: 'Kanjo Spirit',
        tagline: 'Lightweight loops, midnight spirit',
        heroImage: '',
        gallery: [],
        stats: { horsepower: 42, torque: 32, weight: 92, handling: 80, style: 90 },
        specs: {
          hp: '200hp',
          torque: '140 lb-ft',
          weight: '2150 lbs',
          zeroToSixty: '6.0s',
          drivetrain: 'FWD',
          transmission: '5-Speed Manual'
        },
        mods: {
          engine: ['B18C Type R Swap', 'Skunk2 Ultra Series Manifold', 'PLM Header', 'Hondata S300'],
          suspension: ['Function & Form Type 2'],
          exterior: ['Mugen RNR 15x7', "J's Racing Carbon Hood", 'Bumper Tuck'],
          interior: ['Bride Low Max', 'NRG Quick Release']
        },
        status: 'in-progress',
        featured: false,
        trending: false,
        isNew: true,
        views: 445,
        ownerName: 'Dan',
        ownerAvatar: '',
        createdAt: daysAgo(5),
        updatedAt: daysAgo(1)
      }
    ];
  }

  // ─── Expose ─────────────────────────────────────────────────────────
  window.BuildSheet.MockData = {
    getCars: getCars,
    getUsers: getUsers
  };
})();
