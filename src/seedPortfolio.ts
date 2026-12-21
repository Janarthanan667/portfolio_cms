import 'dotenv/config'
import { getPayload } from 'payload'
import config from './payload.config'

async function seedPortfolio() {
  const payload = await getPayload({ config })

  // 1. Site Settings
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      brandName: 'Sharmile S',
      navActionLabel: 'About',
      navActionHref: '#about',
      footerText:
        '© 2026 Sharmile S. All rights reserved. Software Engineer — C++, Linux & Wireless Connectivity.',
    },
  })

  // 2. Hero
  await payload.updateGlobal({
    slug: 'hero',
    data: {
      roleLabel: 'Software Engineer',
      headlineLine1: 'I build',
      headlineLine2: 'systems that',
      rotatingWords: [
        { text: 'C++ Systems', color: '#3e3befff' },
        { text: 'Linux Apps', color: '#FBBF24' },
        { text: 'Wi-Fi & AP', color: '#22C55E' },
        { text: 'Cellular', color: '#EA6C11' },
        { text: 'Bluetooth', color: '#A855F7' },
      ],
      bio: 'Software Engineer with 1.8 years of experience in C++ software development, Linux-based application development, networking, and system integration. Experienced in developing and debugging software modules for Wi-Fi, Bluetooth, and Cellular connectivity with strong understanding of OOP, data structures, IPC, multithreading, and networking concepts.',
      resumeLabel: 'Get Resume',
      resumeUrl: '/assets/Sharmile_S_Resume.pdf',
      profileImageUrl: '/assets/images/sharmile_profile.png',
      stats: [
        { value: 1.8, decimals: 1, suffix: '+', label: 'YEARS EXP' },
        { value: 4, decimals: 0, suffix: '+', label: 'WIRELESS TECHS' },
        { value: 8.3, decimals: 1, suffix: '', label: 'B.E. CGPA' },
      ],
    },
  })

  // 3. Marquee
  await payload.updateGlobal({
    slug: 'marquee',
    data: {
      items: [
        'C++ & STL',
        'Linux System Programming',
        'Wi-Fi & AP Config',
        'Cellular Connectivity',
        'Bluetooth & DBus',
        'IPC & Multithreading',
        'Docker & RabbitMQ',
        'libnm & libmm',
      ].map((text) => ({ text })),
    },
  })

  // 4. About
  await payload.updateGlobal({
    slug: 'about',
    data: {
      sectionLabel: 'Background',
      sectionTitle: 'Hello! This is Sharmile S.',
      profileImageUrl: '/assets/images/sharmile_profile.png',
      experiences: [
        {
          role: 'Software Engineer',
          period: 'Feb 2025 – Present',
          company: 'Natrinai Technologies Pvt. Ltd., Chennai',
          desc: 'Designed and implemented Wi-Fi access point triggering logic in C++, improving connectivity reliability and reducing connection setup delays. Developed protocol-handling modules to enhance cellular connectivity and integrated baseband operations for improved system performance. Built Bluetooth pairing and communication modules using DBus, worked with libnm/libmm for network configuration, containerized modules with Docker, and integrated RabbitMQ for asynchronous IPC.',
        },
        {
          role: 'B.E., Electronics & Communication Engineering',
          period: '2020 – 2024',
          company: 'Kingston Engineering College, Vellore',
          desc: 'Graduated with 8.3 CGPA. Specialized in embedded communication, signal processing, wireless hardware interfacing, and digital systems architecture.',
        },
        {
          role: 'Unified Wireless Connectivity Framework',
          period: 'Architecture & Implementation',
          company: 'Natrinai Technologies Pvt. Ltd.',
          desc: 'Designed and developed unified connectivity supporting dual-band Wi-Fi (client + AP), Cellular, and Bluetooth. Built with hostapd, KEA-DHCP, libnm, libmm, ModemManager, DBus, RabbitMQ, and Docker in modern C++.',
        },
      ],
    },
  })

  // 5. Contact
  await payload.updateGlobal({
    slug: 'contact',
    data: {
      sectionLabel: 'Get in Touch',
      title: 'Bring Me a Hard Problem',
      description:
        'Whether you are looking for a C++ software engineer, Linux systems developer, or wireless networking specialist, feel free to reach out.',
      email: 'ssharmile24@gmail.com',
      phone: '+91 8248569350',
      location: 'Velachery, Chennai, India',
      defaultSubject: 'Software Engineering Role',
    },
  })

  // 6. Projects
  const projects = [
    {
      slug: 'wifi_access_point',
      order: 1,
      title: 'Wi-Fi Access Point Triggering & Dual-Band Logic',
      client: 'Natrinai Technologies Pvt. Ltd.',
      companyTag: 'Wi-Fi / AP',
      categoryTag: 'C++ • hostapd • KEA-DHCP',
      duration: 'Feb 2025 – Present',
      award: 'Zero Latency Setup',
      category: 'wifi',
      excerpt:
        'Designed and implemented Wi-Fi access point triggering logic in C++, improving connectivity reliability and reducing connection setup delays across dual-band configurations.',
      metricHighlight: 'Eliminated AP triggering race conditions & improved reconnect reliability',
      overview:
        'Designed and implemented an embedded Wi-Fi access point triggering subsystem in C++. Configured hostapd and KEA-DHCP to manage secure WPA2/WPA3 access points, and integrated libnm/libmm for client dual-band management.',
      problem:
        'Concurrent multi-radio operations in embedded Linux caused race conditions and significant connection setup delays during client-to-AP role transitions. The access point required deterministic triggering logic, isolated radio channel management, and instant DHCP lease resolution.',
      approach:
        '1. Designed deterministic state machine in C++ for access point triggering and client handoff.<br>2. Configured hostapd for secure WPA2/WPA3 AP provisioning and KEA-DHCP for sub-second IP leasing.<br>3. Handled dual-band 2.4GHz & 5GHz switching with native libnm and libmm API calls.<br>4. Integrated Marvell and Sierra Wireless hardware drivers directly with Linux network stack.',
      stats: [
        { val: 'Dual-Band', desc: '2.4GHz & 5GHz concurrent radio management' },
        { val: 'KEA-DHCP', desc: 'Fast lease resolution with hostapd integration' },
        { val: 'libnm & libmm', desc: 'Direct C++ network control integration' },
      ],
      impact:
        'Dramatically reduced connection setup latency, delivered stable dual-band client-AP switching, and eliminated AP startup crashes.',
      ribbon: {
        bg: 'linear-gradient(90deg, #FAD674 0%, #FEE59A 50%, #FAD674 100%)',
        border: '1.5px solid rgba(185, 130, 15, 0.45)',
        textColor: '#3D2802',
        glyphColor: '#7A5205',
        track1: ['Wi-Fi & AP', 'hostapd', 'Dual-Band 5GHz', 'C++ Engine', 'Zero Latency', 'KEA-DHCP'].map((text) => ({ text })),
        track2: ['Access Point', '802.11ax', 'WPA3 Secure', 'Linux Driver', 'Radio Management', 'Sub-Second Lease'].map((text) => ({ text })),
      },
    },
    {
      slug: 'cellular_baseband',
      order: 2,
      title: 'Cellular Protocol Handling & Baseband Operations',
      client: 'Natrinai Technologies Pvt. Ltd.',
      companyTag: 'Cellular LTE',
      categoryTag: 'C++ • ModemManager • libmm',
      duration: 'Feb 2025 – Present',
      award: 'High-Throughput Baseband',
      category: 'cellular',
      excerpt:
        'Developed protocol-handling modules to enhance cellular connectivity and integrated baseband operations for improved system performance and automatic carrier failover.',
      metricHighlight: 'Seamless cellular failover & baseband command handling',
      overview:
        'Engineered cellular modem management, AT command orchestration, and network interface activation using ModemManager and libmm in modern C++.',
      problem:
        'Cellular modems experienced frequent connection drops during cell tower handovers and high-throughput traffic bursts. Baseband operations lacked efficient asynchronous command queues, causing thread blocking.',
      approach:
        '1. Built asynchronous protocol-handling modules interfacing directly with ModemManager and libmm.<br>2. Integrated Sierra Wireless baseband operations with optimized AT command parsing.<br>3. Implemented automated APN provisioning, signal quality polling, and data session recovery.<br>4. Handled multi-SIM / carrier routing rules seamlessly.',
      stats: [
        { val: 'ModemManager', desc: 'Direct libmm D-Bus interface integration' },
        { val: '4G / LTE', desc: 'Cellular modem lifecycle management' },
        { val: 'Zero-Drop', desc: 'Automated session recovery & failover' },
      ],
      impact:
        'Delivered highly reliable cellular connectivity across mission-critical devices with automated reconnection and optimized baseband throughput.',
      ribbon: {
        bg: 'linear-gradient(90deg, #A7F3B5 0%, #C4FACF 50%, #A7F3B5 100%)',
        border: '1.5px solid rgba(22, 145, 55, 0.45)',
        textColor: '#0A3E15',
        glyphColor: '#156828',
        track1: ['Cellular LTE', 'ModemManager', 'Baseband Ops', 'libmm C++', 'Zero-Drop', '4G Carrier'].map((text) => ({ text })),
        track2: ['Telecom Baseband', 'High-Throughput', 'Sierra Wireless', 'SIM Failover', 'Protocol Stack', 'Network Daemon'].map((text) => ({ text })),
      },
    },
    {
      slug: 'bluetooth_dbus',
      order: 3,
      title: 'Bluetooth Pairing & D-Bus Communication Daemon',
      client: 'Natrinai Technologies Pvt. Ltd.',
      companyTag: 'Bluetooth DBus',
      categoryTag: 'C++ • DBus • HCI • BlueZ',
      duration: 'Feb 2025 – Present',
      award: 'Multi-Peripheral Discovery',
      category: 'system',
      excerpt:
        'Developed Bluetooth pairing and communication modules using DBus, enabling reliable device discovery and high-speed data transfer across multiple peripherals.',
      metricHighlight: 'Low-latency multi-device discovery & D-Bus IPC',
      overview:
        'Architected a C++ Bluetooth service utilizing Host Controller Interface (HCI) and system D-Bus to manage pairing, authentication, and structured data exchange.',
      problem:
        'Peripherals encountered dropped pairing requests and discovery timeouts when communicating concurrently across crowded RF spectrums.',
      approach:
        '1. Built C++ Bluetooth communication daemons leveraging Linux BlueZ over D-Bus.<br>2. Implemented custom HCI commands for discovery and pairing handshakes.<br>3. Designed thread-safe D-Bus IPC methods, signals, and properties.<br>4. Structured packet serialization using JSON-based formats for peripheral APIs.',
      stats: [
        { val: 'HCI / BlueZ', desc: 'Direct hardware controller abstraction' },
        { val: 'D-Bus IPC', desc: 'Asynchronous system bus integration' },
        { val: 'Multi-Device', desc: 'Simultaneous peripheral pairing' },
      ],
      impact:
        'Achieved seamless peripheral discovery and resilient data streaming across Bluetooth Low Energy and Classic devices.',
      ribbon: {
        bg: 'linear-gradient(90deg, #BFDBFE 0%, #DBEAFE 50%, #BFDBFE 100%)',
        border: '1.5px solid rgba(59, 130, 246, 0.45)',
        textColor: '#1E3A8A',
        glyphColor: '#2563EB',
        track1: ['Bluetooth DBus', 'BlueZ Daemon', 'HCI Layer', 'C++ IPC', 'Multi-Device', 'RF Discovery'].map((text) => ({ text })),
        track2: ['Pairing Handshake', 'Low Latency', 'Thread-Safe', 'System Bus', 'BLE Peripheral', 'JSON Protocol'].map((text) => ({ text })),
      },
    },
    {
      slug: 'rabbitmq_docker_framework',
      order: 4,
      title: 'Asynchronous IPC & Containerized Microservices',
      client: 'Natrinai Technologies Pvt. Ltd.',
      companyTag: 'RabbitMQ IPC',
      categoryTag: 'RabbitMQ • Docker • Valgrind • Git',
      duration: 'Feb 2025 – Present',
      award: 'Modular Microservice Deployment',
      category: 'system',
      excerpt:
        'Integrated RabbitMQ-based messaging framework and Docker containers for asynchronous communication between network services, monitored with Valgrind.',
      metricHighlight: 'Decoupled IPC architecture with zero memory leaks',
      overview:
        'Developed an asynchronous messaging bus connecting network daemons, telemetry loggers, and hardware drivers with Docker containerization.',
      problem:
        'Synchronous inter-process communication caused cascading delays when one network daemon blocked on I/O. Services needed decoupled event publishing.',
      approach:
        '1. Integrated RabbitMQ AMQP message broker for publish/subscribe event routing across daemons.<br>2. Containerized individual networking modules in lightweight Docker environments.<br>3. Performed strict memory leak and concurrency profiling using Valgrind.<br>4. Maintained CI/CD version control workflows using Git and Azure DevOps.',
      stats: [
        { val: 'RabbitMQ', desc: 'Asynchronous pub/sub message queues' },
        { val: 'Docker', desc: 'Isolated, portable container deployment' },
        { val: 'Valgrind Clean', desc: 'Zero memory leaks & thread safety' },
      ],
      impact:
        'Provided a scalable, modular architecture that allows independent updates to network services without downtime.',
      ribbon: {
        bg: 'linear-gradient(90deg, #FED7AA 0%, #FFEDD5 50%, #FED7AA 100%)',
        border: '1.5px solid rgba(234, 88, 12, 0.45)',
        textColor: '#431407',
        glyphColor: '#C2410C',
        track1: ['RabbitMQ IPC', 'Docker Containers', 'Valgrind Clean', 'Microservices', 'AMQP Broker', 'Zero Leaks'].map((text) => ({ text })),
        track2: ['Asynchronous Queues', 'Decoupled Events', 'Linux Daemons', 'Git CI/CD', 'High Concurrency', 'Event Routing'].map((text) => ({ text })),
      },
    },
  ]

  for (const project of projects) {
    const existing = await payload.find({
      collection: 'projects',
      where: { slug: { equals: project.slug } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({ collection: 'projects', data: project })
    }
  }

  // 7. Expertise Pillars
  const pillars = [
    {
      num: '01',
      order: 1,
      category: 'ARCHITECTURE',
      title: 'C++ & Object-Oriented Design',
      desc: 'Deep mastery of C++, OOP, STL, and Data Structures to build low-latency, deterministic, and memory-efficient networking modules.',
      icon: 'Cpu',
    },
    {
      num: '02',
      order: 2,
      category: 'WIRELESS',
      title: 'Wi-Fi & Access Point Config',
      desc: 'Designed AP triggering logic in C++, configured hostapd and KEA-DHCP, and handled dual-band operations to eliminate connection delays.',
      icon: 'Wifi',
    },
    {
      num: '03',
      order: 3,
      category: 'TELECOM',
      title: 'Cellular & Baseband Integration',
      desc: 'Developed protocol-handling modules, integrated ModemManager and libmm, and streamlined baseband operations for reliable cell tower handovers.',
      icon: 'Radio',
    },
    {
      num: '04',
      order: 4,
      category: 'CONNECTIVITY',
      title: 'Bluetooth & D-Bus IPC',
      desc: 'Built pairing and communication modules over D-Bus and HCI, enabling reliable multi-peripheral discovery and structured data transfer.',
      icon: 'Bluetooth',
    },
    {
      num: '05',
      order: 5,
      category: 'ASYNC MESSAGING',
      title: 'RabbitMQ & Inter-Process Comm',
      desc: 'Implemented RabbitMQ messaging framework and multithreaded IPC for decoupled, asynchronous communication between system daemons.',
      icon: 'Network',
    },
    {
      num: '06',
      order: 6,
      category: 'DEVOPS & TOOLS',
      title: 'Docker, Valgrind & Git',
      desc: 'Containerized networking modules for consistent deployment across environments, profiled memory with Valgrind, and managed CI/CD with Git.',
      icon: 'Box',
    },
  ]

  await payload.updateGlobal({
    slug: 'core-competencies',
    data: {
      items: pillars.map(({ num, category, title, desc, icon }) => ({
        num,
        category,
        title,
        desc,
        icon: icon as 'Cpu' | 'Wifi' | 'Radio' | 'Bluetooth' | 'Network' | 'Box',
      })),
    },
  })

  payload.logger.info('Portfolio seed completed successfully!')
  process.exit(0)
}

seedPortfolio().catch((err) => {
  console.error('Seed error:', err)
  process.exit(1)
})
