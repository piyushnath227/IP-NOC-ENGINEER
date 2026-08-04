
const COMMANDS = [
  {
    "category": "1. Device Identification & Basics",
    "task": "Check device model, software version, uptime",
    "cisco": "show version",
    "iosxr": "show version",
    "huawei": "display version",
    "bdcom": "show version",
    "notes": "First command to run on any unknown device - confirms vendor/platform instantly."
  },
  {
    "category": "1. Device Identification & Basics",
    "task": "Check hardware inventory / serial numbers",
    "cisco": "show inventory",
    "iosxr": "show inventory",
    "huawei": "display device",
    "bdcom": "show system",
    "notes": "Useful for RMA / hardware replacement tickets."
  },
  {
    "category": "1. Device Identification & Basics",
    "task": "Check current running configuration",
    "cisco": "show running-config",
    "iosxr": "show running-config",
    "huawei": "display current-configuration",
    "bdcom": "show running-config",
    "notes": "Read-only. Do not paste full output into tickets - sensitive info; extract only relevant section."
  },
  {
    "category": "1. Device Identification & Basics",
    "task": "Check hostname / device naming",
    "cisco": "show running-config | include hostname",
    "iosxr": "show running-config | include hostname",
    "huawei": "display current-configuration | include sysname",
    "bdcom": "show running-config | include hostname",
    "notes": "Confirms which physical box you are actually logged into."
  },
  {
    "category": "2. Interface / Port Status",
    "task": "Quick summary of ALL ports (status/speed/duplex/vlan)",
    "cisco": "show interface status",
    "iosxr": "show interfaces description",
    "huawei": "display interface brief",
    "bdcom": "show interface status",
    "notes": "Best FIRST command for 'port down' complaints - scan whole switch in one screen."
  },
  {
    "category": "2. Interface / Port Status",
    "task": "Detailed stats for ONE interface (errors, rates, protocol state)",
    "cisco": "show interface Fa0/8",
    "iosxr": "show interface TenGigE0/0/0/17.562",
    "huawei": "display interface GigabitEthernet0/0/1",
    "bdcom": "show interface ethernet 0/8",
    "notes": "Check 'line protocol is up/down', input/output errors, CRC, carrier transitions."
  },
  {
    "category": "2. Interface / Port Status",
    "task": "Check interface error counters only",
    "cisco": "show interface Fa0/8 counters errors",
    "iosxr": "show controllers TenGigE0/0/0/17 phy",
    "huawei": "display interface GigabitEthernet0/0/1 | include error",
    "bdcom": "show interface ethernet 0/8 | include error",
    "notes": "High/rising error counts across repeated checks = degrading physical layer, not a clean break."
  },
  {
    "category": "2. Interface / Port Status",
    "task": "Bring a port up/down (CONFIG - use only with senior approval)",
    "cisco": "configure terminal / interface Fa0/8 / no shutdown",
    "iosxr": "configure / interface Te0/0/0/17.562 / no shutdown",
    "huawei": "system-view / interface GigabitEthernet0/0/1 / undo shutdown",
    "bdcom": "configure terminal / interface eth 0/8 / no shutdown",
    "notes": "CONFIG-CHANGING. Never run without explicit written approval/ticket instruction as a beginner."
  },
  {
    "category": "3. Optical Power / Transceiver (SFP) Diagnostics",
    "task": "Check Tx/Rx optical power, temp, voltage on an SFP",
    "cisco": "show interface Fa0/8 transceiver detail",
    "iosxr": "show controllers TenGigE0/0/0/17 optics",
    "huawei": "display transceiver interface GigabitEthernet0/0/1 verbose",
    "bdcom": "show interface ethernet 0/8 transceiver",
    "notes": "KEY command for 'link down / no light' faults. Rx near/below Low-Alarm threshold = fiber cut/dirty/far-end off."
  },
  {
    "category": "3. Optical Power / Transceiver (SFP) Diagnostics",
    "task": "Quick transceiver inventory (all SFPs on device)",
    "cisco": "show interface transceiver",
    "iosxr": "show controllers optics summary",
    "huawei": "display transceiver interface",
    "bdcom": "show interface transceiver",
    "notes": "Confirms SFP is physically present & recognised ('Not Present' = missing/faulty module)."
  },
  {
    "category": "4. MAC Address Table",
    "task": "View full MAC table (all VLANs, all ports)",
    "cisco": "show mac address-table",
    "iosxr": "show l2vpn forwarding mac-address-table",
    "huawei": "display mac-address",
    "bdcom": "show mac-address-table",
    "notes": "Confirms whether ANY traffic/learning is happening on the device."
  },
  {
    "category": "4. MAC Address Table",
    "task": "View MAC table for a specific VLAN",
    "cisco": "show mac address-table vlan 562",
    "iosxr": "show l2vpn forwarding mac-address-table vlan 562",
    "huawei": "display mac-address vlan 562",
    "bdcom": "show mac-address-table vlan 562",
    "notes": "'0 entries' on a customer VLAN = no traffic at all = supports link-down / fiber-fault diagnosis."
  },
  {
    "category": "4. MAC Address Table",
    "task": "View only DYNAMIC (learned via traffic) MAC entries",
    "cisco": "show mac address-table dynamic vlan 562",
    "iosxr": "show l2vpn forwarding mac-address-table vlan 562 | include dynamic",
    "huawei": "display mac-address dynamic vlan 562",
    "bdcom": "show mac-address-table dynamic vlan 562",
    "notes": "Correct syntax order: 'mac address-table' THEN 'dynamic' THEN 'vlan <no>'. Excludes static/manual entries."
  },
  {
    "category": "4. MAC Address Table",
    "task": "View MAC table for a specific interface",
    "cisco": "show mac address-table interface Fa0/8",
    "iosxr": "show l2vpn forwarding mac-address-table location <node>",
    "huawei": "display mac-address interface GigabitEthernet0/0/1",
    "bdcom": "show mac-address-table interface ethernet 0/8",
    "notes": "Tells you exactly what device/MAC is (or isn't) plugged into that port."
  },
  {
    "category": "4. MAC Address Table",
    "task": "Find which port a specific MAC address is on",
    "cisco": "show mac address-table address 2401.c7e2.3a8a",
    "iosxr": "show l2vpn forwarding mac-address-table | include <mac>",
    "huawei": "display mac-address <mac-addr>",
    "bdcom": "show mac-address-table address 2401.c7e2.3a8a",
    "notes": "Useful for tracing a device across a switch when port mapping is unclear."
  },
  {
    "category": "5. ARP Table",
    "task": "View full ARP table",
    "cisco": "show arp",
    "iosxr": "show arp",
    "huawei": "display arp",
    "bdcom": "show arp",
    "notes": "Confirms IP-to-MAC resolution is happening."
  },
  {
    "category": "5. ARP Table",
    "task": "View ARP table inside a specific VRF",
    "cisco": "show arp vrf KSE-L3",
    "iosxr": "show arp vrf KSE-L3",
    "huawei": "display arp vpn-instance KSE-L3",
    "bdcom": "show arp vrf KSE-L3",
    "notes": "For MPLS L3VPN customers - confirms PE has learned customer's MAC via that VRF."
  },
  {
    "category": "5. ARP Table",
    "task": "Clear a stuck/stale ARP entry (CONFIG - senior approval)",
    "cisco": "clear arp-cache",
    "iosxr": "clear arp-cache vrf KSE-L3",
    "huawei": "reset arp all",
    "bdcom": "clear arp-cache",
    "notes": "Only after confirming with senior - clearing ARP briefly interrupts traffic on that entry."
  },
  {
    "category": "6. Ping / Traceroute / Reachability",
    "task": "Basic ping",
    "cisco": "ping 172.16.171.94",
    "iosxr": "ping 172.16.171.94",
    "huawei": "ping 172.16.171.94",
    "bdcom": "ping 172.16.171.94",
    "notes": "Universal first reachability test on every platform."
  },
  {
    "category": "6. Ping / Traceroute / Reachability",
    "task": "Ping inside a specific VRF, with source IP",
    "cisco": "ping vrf KSE-L3 172.16.171.94 source 172.16.171.92",
    "iosxr": "ping vrf KSE-L3 172.16.171.94 source 172.16.171.92",
    "huawei": "ping -vpn-instance KSE-L3 -a 172.16.171.92 172.16.171.94",
    "bdcom": "ping vrf KSE-L3 172.16.171.94",
    "notes": "Required for MPLS L3VPN customers - must specify VRF or you ping the wrong routing table."
  },
  {
    "category": "6. Ping / Traceroute / Reachability",
    "task": "Traceroute (path + hop-by-hop latency)",
    "cisco": "traceroute 172.16.171.94",
    "iosxr": "traceroute vrf KSE-L3 172.16.171.94",
    "huawei": "tracert 172.16.171.94",
    "bdcom": "traceroute 172.16.171.94",
    "notes": "Shows exactly where in the path traffic stops - useful for MPLS core faults vs access faults."
  },
  {
    "category": "7. VLAN",
    "task": "List all VLANs and their assigned ports",
    "cisco": "show vlan brief",
    "iosxr": "show l2vpn bridge-domain brief",
    "huawei": "display vlan",
    "bdcom": "show vlan",
    "notes": "Confirms customer's port is in the correct VLAN."
  },
  {
    "category": "7. VLAN",
    "task": "Show details of one VLAN interface (SVI)",
    "cisco": "show interface vlan 703",
    "iosxr": "show interface BVI703",
    "huawei": "display interface Vlanif703",
    "bdcom": "show interface vlan 703",
    "notes": "Checks Layer 3 status of the VLAN interface itself, separate from physical port."
  },
  {
    "category": "8. Routing / BGP (MPLS PE routers)",
    "task": "Check BGP neighbor/session state",
    "cisco": "show bgp vrf KSE-L3 summary",
    "iosxr": "show bgp vrf KSE-L3 summary",
    "huawei": "display bgp vpnv4 vpn-instance KSE-L3 peer",
    "bdcom": "show ip bgp summary",
    "notes": "Neighbor state must show 'Established'. Idle/Active/Connect = session down = no routing exchange."
  },
  {
    "category": "8. Routing / BGP (MPLS PE routers)",
    "task": "Check routing table inside a VRF",
    "cisco": "show ip route vrf KSE-L3",
    "iosxr": "show route vrf KSE-L3",
    "huawei": "display ip routing-table vpn-instance KSE-L3",
    "bdcom": "show ip route vrf KSE-L3",
    "notes": "Confirms whether a route to the customer subnet even exists."
  },
  {
    "category": "8. Routing / BGP (MPLS PE routers)",
    "task": "Check MPLS LDP/label forwarding state",
    "cisco": "show mpls ldp neighbor",
    "iosxr": "show mpls ldp neighbor",
    "huawei": "display mpls ldp peer",
    "bdcom": "show mpls ldp neighbor",
    "notes": "For core-side MPLS transport faults (different from PE-CE access faults)."
  },
  {
    "category": "9. Neighbor Discovery (CDP / LLDP)",
    "task": "Show directly connected neighbor devices",
    "cisco": "show cdp neighbor",
    "iosxr": "show lldp neighbor",
    "huawei": "display lldp neighbor",
    "bdcom": "show cdp neighbor",
    "notes": "Cisco defaults to CDP (Cisco-only); LLDP is the open-standard equivalent most other vendors use."
  },
  {
    "category": "9. Neighbor Discovery (CDP / LLDP)",
    "task": "Show LLDP neighbors (cross-vendor standard)",
    "cisco": "show lldp neighbor",
    "iosxr": "show lldp neighbor",
    "huawei": "display lldp neighbor",
    "bdcom": "show lldp neighbor",
    "notes": "Use LLDP when connecting Cisco to non-Cisco gear - CDP won't be seen by other vendors."
  },
  {
    "category": "10. Logs / System Health",
    "task": "View recent system log / error messages",
    "cisco": "show logging",
    "iosxr": "show logging",
    "huawei": "display logbuffer",
    "bdcom": "show logging",
    "notes": "Look for interface flap messages (%LINK-3-UPDOWN), power/fan alarms, or config-change entries."
  },
  {
    "category": "10. Logs / System Health",
    "task": "Check CPU / memory utilization",
    "cisco": "show processes cpu",
    "iosxr": "show processes cpu",
    "huawei": "display cpu-usage",
    "bdcom": "show cpu",
    "notes": "Rule out device overload as a cause of intermittent issues."
  },
  {
    "category": "10. Logs / System Health",
    "task": "Check environment (power supply, fan, temperature)",
    "cisco": "show environment",
    "iosxr": "show environment",
    "huawei": "display environment",
    "bdcom": "show environment",
    "notes": "Hardware health check - relevant for chassis-level faults, not single-port faults."
  },
  {
    "category": "11. Save Configuration (only after approved CONFIG changes)",
    "task": "Save running-config to startup-config",
    "cisco": "write memory  (or: copy running-config startup-config)",
    "iosxr": "commit",
    "huawei": "save",
    "bdcom": "write",
    "notes": "IOS-XR uses a candidate-config model - you MUST type 'commit' or changes do not apply at all."
  },
  {
    "category": "11. Save Configuration (only after approved CONFIG changes)",
    "task": "View config differences before committing (IOS-XR)",
    "cisco": "n/a (IOS applies instantly)",
    "iosxr": "show configuration merge  /  show commit changes diff",
    "huawei": "display configuration candidate",
    "bdcom": "n/a",
    "notes": "IOS-XR lets you review pending changes before commit - use this to avoid mistakes."
  },
  {
    "category": "12. CPE / Customer Device Verification (when Rainmaker is wrong/outdated)",
    "task": "Neighbor discovery to detect a real CPE on the port (Cisco-to-Cisco)",
    "cisco": "show cdp neighbor detail",
    "iosxr": "show cdp neighbor detail (if supported)",
    "huawei": "n/a (use LLDP)",
    "bdcom": "n/a (use LLDP)",
    "notes": "CDP is Cisco-proprietary - only works if BOTH ends are Cisco. Use LLDP for anything else."
  },
  {
    "category": "12. CPE / Customer Device Verification (when Rainmaker is wrong/outdated)",
    "task": "Neighbor discovery, cross-vendor standard",
    "cisco": "show lldp neighbor detail",
    "iosxr": "show lldp neighbor detail",
    "huawei": "display lldp neighbor detail",
    "bdcom": "show lldp neighbor detail",
    "notes": "Works even if CPE is a different vendor than the switch. Best universal check for 'is a real device plugged in'."
  },
  {
    "category": "12. CPE / Customer Device Verification (when Rainmaker is wrong/outdated)",
    "task": "Confirm a device is passing traffic on the port (MAC learn)",
    "cisco": "show mac address-table interface Fa0/8",
    "iosxr": "show l2vpn forwarding mac-address-table location <node>",
    "huawei": "display mac-address interface GigabitEthernet0/0/1",
    "bdcom": "show mac-address-table interface ethernet 0/8",
    "notes": "A learned MAC = something is connected and active, regardless of what Rainmaker's CPE field says."
  },
  {
    "category": "12. CPE / Customer Device Verification (when Rainmaker is wrong/outdated)",
    "task": "Confirm CPE IP is alive via ARP",
    "cisco": "show arp vrf <vrf> | include <cpe-ip>",
    "iosxr": "show arp vrf <vrf>",
    "huawei": "display arp vpn-instance <vrf>",
    "bdcom": "show arp vrf <vrf>",
    "notes": "Resolved ARP entry for the CPE's IP = device is alive on the network; ARP only populates from real traffic."
  },
  {
    "category": "12. CPE / Customer Device Verification (when Rainmaker is wrong/outdated)",
    "task": "Ping the CPE's management/LAN IP directly",
    "cisco": "ping vrf <vrf> <cpe-ip>",
    "iosxr": "ping vrf <vrf> <cpe-ip>",
    "huawei": "ping -vpn-instance <vrf> <cpe-ip>",
    "bdcom": "ping vrf <vrf> <cpe-ip>",
    "notes": "Direct proof of reachability, independent of the Rainmaker record."
  },
  {
    "category": "12. CPE / Customer Device Verification (when Rainmaker is wrong/outdated)",
    "task": "Check interface traffic counters for recent activity",
    "cisco": "show interface Fa0/8 | include packets",
    "iosxr": "show interface Te0/0/0/17.562 | include packets",
    "huawei": "display interface GigabitEthernet0/0/1 | include packets",
    "bdcom": "show interface ethernet 0/8 | include packets",
    "notes": "Steadily increasing packet counters across two checks a few minutes apart = live traffic = CPE is active."
  },
  {
    "category": "13. Spanning Tree Protocol (STP)",
    "task": "Check STP status/port role (blocking, forwarding, etc.)",
    "cisco": "show spanning-tree",
    "iosxr": "show spanning-tree (bridge-domain context)",
    "huawei": "display stp brief",
    "bdcom": "show spanning-tree",
    "notes": "A port stuck in 'blocking' explains 'link up but no traffic passing' complaints."
  },
  {
    "category": "13. Spanning Tree Protocol (STP)",
    "task": "Check STP status for a specific VLAN",
    "cisco": "show spanning-tree vlan 562",
    "iosxr": "n/a (MPLS core doesn't run per-VLAN STP)",
    "huawei": "display stp vlan 562 brief",
    "bdcom": "show spanning-tree vlan 562",
    "notes": "Useful on access/aggregation switches with loops or redundant uplinks."
  },
  {
    "category": "14. Port-Channel / LACP (Link Aggregation)",
    "task": "Check port-channel/LACP bundle status",
    "cisco": "show etherchannel summary",
    "iosxr": "show bundle",
    "huawei": "display eth-trunk",
    "bdcom": "show port-channel",
    "notes": "Confirms all member links are bundled/active - a down member link can silently halve capacity."
  },
  {
    "category": "14. Port-Channel / LACP (Link Aggregation)",
    "task": "Check LACP neighbor details",
    "cisco": "show lacp neighbor",
    "iosxr": "show lacp <bundle-id>",
    "huawei": "display lacp trunk-member",
    "bdcom": "show lacp neighbor",
    "notes": "Confirms LACP negotiation matches on both ends of the bundle."
  },
  {
    "category": "15. NAT",
    "task": "View active NAT translations",
    "cisco": "show ip nat translations",
    "iosxr": "n/a (rare on IOS-XR core)",
    "huawei": "display nat session",
    "bdcom": "show ip nat translations",
    "notes": "Useful when customer complains about reachability from public internet side."
  },
  {
    "category": "16. Static Routes / OSPF",
    "task": "View static routes",
    "cisco": "show ip route static",
    "iosxr": "show route static",
    "huawei": "display ip routing-table protocol static",
    "bdcom": "show ip route static",
    "notes": "Confirms a manually configured route exists and points to the right next-hop."
  },
  {
    "category": "16. Static Routes / OSPF",
    "task": "View OSPF neighbor state",
    "cisco": "show ip ospf neighbor",
    "iosxr": "show ospf neighbor",
    "huawei": "display ospf peer brief",
    "bdcom": "show ip ospf neighbor",
    "notes": "Neighbor state should show 'FULL'. Stuck at INIT/2-WAY = adjacency problem, core-side fault."
  },
  {
    "category": "17. Port Security / Error-Disabled Ports",
    "task": "Check if a port is error-disabled and why",
    "cisco": "show interface status err-disabled",
    "iosxr": "n/a (rare on core routers)",
    "huawei": "display port error-down",
    "bdcom": "show interface status err-disabled",
    "notes": "err-disabled usually means a security violation, loop, or duplicate MAC was detected - not a fiber fault."
  },
  {
    "category": "17. Port Security / Error-Disabled Ports",
    "task": "Recover an error-disabled port (CONFIG - senior approval)",
    "cisco": "interface Fa0/8 / shutdown / no shutdown",
    "iosxr": "n/a",
    "huawei": "interface GigabitEthernet0/0/1 / shutdown / undo shutdown",
    "bdcom": "interface eth 0/8 / shutdown / no shutdown",
    "notes": "CONFIG-CHANGING. Confirm root cause first - simply bouncing the port can trigger the same shutdown again."
  },
  {
    "category": "18. Speed / Duplex Settings",
    "task": "Check current speed/duplex negotiation on a port",
    "cisco": "show interface Fa0/8 | include duplex",
    "iosxr": "show controllers Te0/0/0/17 | include speed",
    "huawei": "display interface GigabitEthernet0/0/1 | include duplex",
    "bdcom": "show interface ethernet 0/8 | include duplex",
    "notes": "Mismatched duplex (one side auto, other forced) causes late collisions and slow/unstable links."
  },
  {
    "category": "19. Extended Ping & MPLS Traceroute",
    "task": "Extended ping (custom count/size/source, interactive)",
    "cisco": "ping  (then answer prompts: repeat count, size, source, etc.)",
    "iosxr": "ping <ip> count 100 size 1400 source <ip>",
    "huawei": "ping -c 100 -s 1400 -a <src-ip> <dest-ip>",
    "bdcom": "ping <ip> repeat 100 size 1400",
    "notes": "Larger packet sizes / higher counts help surface intermittent loss that a default 5-packet ping misses."
  },
  {
    "category": "19. Extended Ping & MPLS Traceroute",
    "task": "MPLS LSP traceroute (check label-switched path health)",
    "cisco": "traceroute mpls ipv4 <prefix>/<mask>",
    "iosxr": "traceroute mpls ipv4 <prefix>/<mask>",
    "huawei": "tracert lsp ipv4 <prefix> <mask>",
    "bdcom": "n/a (typically access-layer only)",
    "notes": "Use on core PE/P routers to confirm the MPLS path itself, separate from plain IP reachability."
  },
  {
    "category": "20. SNMP / NTP / Syslog (monitoring health)",
    "task": "Check SNMP configuration/status",
    "cisco": "show snmp",
    "iosxr": "show snmp",
    "huawei": "display snmp-agent sys-info",
    "bdcom": "show snmp",
    "notes": "If SNMP is down, your MRTG/NMS graphs will show gaps even though the link itself is fine."
  },
  {
    "category": "20. SNMP / NTP / Syslog (monitoring health)",
    "task": "Check NTP sync status (time accuracy)",
    "cisco": "show ntp status",
    "iosxr": "show ntp associations",
    "huawei": "display ntp-service status",
    "bdcom": "show ntp status",
    "notes": "Unsynced clocks make log timestamps unreliable when correlating fault times across devices."
  },
  {
    "category": "20. SNMP / NTP / Syslog (monitoring health)",
    "task": "Check syslog server configuration",
    "cisco": "show logging | include Trap|Server",
    "iosxr": "show logging",
    "huawei": "display info-center",
    "bdcom": "show logging",
    "notes": "Confirms where logs are being forwarded, useful when building a fault timeline from a central log server."
  },
  {
    "category": "21. License & File Management",
    "task": "Check installed licenses/feature set",
    "cisco": "show license",
    "iosxr": "show license all",
    "huawei": "display license",
    "bdcom": "show license",
    "notes": "Some features (e.g. advanced QoS, BGP scale) require a license - relevant if a command is unexpectedly unavailable."
  },
  {
    "category": "21. License & File Management",
    "task": "List files/backups stored on device flash",
    "cisco": "dir flash:",
    "iosxr": "show media",
    "huawei": "dir flash:",
    "bdcom": "dir",
    "notes": "Useful before/after a config backup, or when checking free space prior to a firmware upgrade."
  },
  {
    "category": "Service & VLAN Verification",
    "task": "Check switchport mode, access VLAN and trunk VLANs",
    "cisco": "show interfaces <interface> switchport\nshow interfaces trunk",
    "iosxr": "show running-config interface <interface>\nshow ethernet tags",
    "huawei": "display current-configuration interface <interface>\ndisplay port vlan <interface>",
    "bdcom": "show running-config interface <interface>\nshow vlan",
    "notes": "Verify access/trunk mode, PVID/native VLAN and allowed VLAN list. Syntax varies by platform."
  },
  {
    "category": "Service & VLAN Verification",
    "task": "Check spanning-tree state on a customer-facing port",
    "cisco": "show spanning-tree interface <interface> detail",
    "iosxr": "show spanning-tree interface <interface>",
    "huawei": "display stp interface <interface>",
    "bdcom": "show spanning-tree interface <interface>",
    "notes": "A physically up port may still be blocked or discarding at Layer 2."
  },
  {
    "category": "QoS & Performance",
    "task": "Check configured policy, policer and service rate",
    "cisco": "show policy-map interface <interface>\nshow running-config interface <interface>",
    "iosxr": "show policy-map interface <interface>",
    "huawei": "display qos configuration interface <interface>\ndisplay traffic-policy applied-record",
    "bdcom": "show policy-map interface <interface>\nshow running-config interface <interface>",
    "notes": "Compare subscribed bandwidth with live policer/shaper values before declaring a speed fault."
  },
  {
    "category": "Routing & VRF",
    "task": "Check a specific route inside a VRF",
    "cisco": "show ip route vrf <vrf> <prefix>",
    "iosxr": "show route vrf <vrf> <prefix>",
    "huawei": "display ip routing-table vpn-instance <vrf> <prefix>",
    "bdcom": "show ip route <prefix>",
    "notes": "Confirm route source, next hop, preference/distance and outgoing interface."
  },
  {
    "category": "MPLS L2VPN / P2P",
    "task": "Check pseudowire, VSI or bridge-domain state",
    "cisco": "show mpls l2transport vc\nshow l2vpn",
    "iosxr": "show l2vpn xconnect\nshow l2vpn bridge-domain",
    "huawei": "display mpls l2vc\ndisplay vsi",
    "bdcom": "Platform dependent; check VLAN/MAC and uplink configuration",
    "notes": "Use for EVPL/P2P services. Command availability depends heavily on platform and software image."
  },
  {
    "category": "Change Awareness",
    "task": "Check recent configuration or interface events",
    "cisco": "show logging | include CONFIG|UPDOWN|LINEPROTO",
    "iosxr": "show logging | include config|UPDOWN|LINEPROTO",
    "huawei": "display logbuffer | include IFNET|DOWN|UP|CFG",
    "bdcom": "show logging",
    "notes": "Correlate the fault start time with configuration changes, flaps or maintenance activity."
  }
];

const workflows = {
  dia: [
    "Validate signup, site, service package and public IP information",
    "Check access port physical state, speed, duplex, errors and optics",
    "Verify access VLAN/PVID and PE sub-interface encapsulation",
    "Verify PE interface IP, ARP for CE gateway and VRF/global route",
    "Ping CE with the correct source; test public pool separately",
    "Check return routing, BGP/static route and customer-side ICMP/firewall policy"
  ],
  l3vpn: [
    "Confirm customer VRF, CE/PE IPs, routing protocol and affected prefixes",
    "Check access port, VLAN and PE sub-interface state",
    "Check ARP inside the correct VRF",
    "Check PE-CE BGP/static/OSPF status and learned routes",
    "Check VPN route propagation and remote-site reachability",
    "Test using correct VRF and source IP from both relevant PE locations"
  ],
  l2vpn: [
    "Confirm both endpoint signup IDs, ports, VLANs and service identifiers",
    "Check physical status, optics and errors at both endpoints",
    "Verify VLAN configuration and MAC learning on both sides",
    "Check VSI, bridge-domain, xconnect or pseudowire state",
    "Compare customer MAC visibility end-to-end",
    "Run controlled loop/test only with authorization; avoid creating a Layer-2 loop"
  ],
  bgp: [
    "Confirm neighbor IP, VRF, ASN and expected advertised prefixes",
    "Check interface and ARP reachability to the neighbor",
    "Check BGP state, uptime and last reset reason",
    "Review logs around the reported flap time",
    "Check prefix filters, route policy, maximum-prefix and authentication",
    "Verify routes before and after the session is restored"
  ],
  speed: [
    "Confirm subscribed package and test methodology",
    "Check interface speed, duplex and negotiation on both ends",
    "Check CRC, drops, overruns, congestion and queue counters twice",
    "Verify QoS policer/shaper values against subscribed bandwidth",
    "Check utilization during the complaint window",
    "Separate provider-path performance from customer LAN/Wi-Fi limitations"
  ]
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function copyText(text, button) {
  navigator.clipboard.writeText(text).then(() => {
    const original = button.textContent;
    button.textContent = "Copied";
    setTimeout(() => button.textContent = original, 1200);
  });
}

function renderCommands() {
  const query = document.querySelector("#commandSearch").value.toLowerCase().trim();
  const vendor = document.querySelector("#vendorFilter").value;
  const category = document.querySelector("#categoryFilter").value;
  const grid = document.querySelector("#commandGrid");

  const filtered = COMMANDS.filter(item => {
    const haystack = JSON.stringify(item).toLowerCase();
    return (!query || haystack.includes(query)) &&
      (!category || item.category === category) &&
      (!vendor || item[vendor]);
  });

  document.querySelector("#commandCount").textContent = `${filtered.length} command groups`;

  grid.innerHTML = filtered.map(item => {
    const vendorBlocks = [
      ["Cisco IOS / IOS-XE", item.cisco],
      ["Cisco IOS-XR", item.iosxr],
      ["Huawei VRP", item.huawei],
      ["BDCOM", item.bdcom]
    ].filter(([name, value]) => value && (!vendor || ({
      cisco: "Cisco IOS / IOS-XE",
      iosxr: "Cisco IOS-XR",
      huawei: "Huawei VRP",
      bdcom: "BDCOM"
    })[vendor] === name));

    return `
      <article class="command-card">
        <div class="command-head">
          <div>
            <span class="eyebrow">${escapeHtml(item.category)}</span>
            <h3>${escapeHtml(item.task)}</h3>
          </div>
        </div>
        <div class="vendor-stack">
          ${vendorBlocks.map(([name, value]) => `
            <div class="vendor-command">
              <div class="vendor-label"><span>${name}</span>
                <button class="copy-btn" onclick='copyText(${JSON.stringify(value)}, this)'>Copy</button>
              </div>
              <pre><code>${escapeHtml(value)}</code></pre>
            </div>`).join("")}
        </div>
        ${item.notes ? `<p class="note">${escapeHtml(item.notes)}</p>` : ""}
      </article>`;
  }).join("") || `<div class="empty-state">No matching commands found. Try another keyword or vendor.</div>`;
}

function populateCategories() {
  const categories = [...new Set(COMMANDS.map(x => x.category))];
  const select = document.querySelector("#categoryFilter");
  categories.forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    select.appendChild(option);
  });
}

function renderWorkflow(type = "dia") {
  const list = document.querySelector("#workflowSteps");
  list.innerHTML = workflows[type].map((step, i) => `
    <li>
      <span class="step-index">${String(i + 1).padStart(2, "0")}</span>
      <div><strong>${escapeHtml(step)}</strong></div>
    </li>`).join("");
}

function calculateSubnet() {
  const ip = document.querySelector("#ipInput").value.trim();
  const cidr = Number(document.querySelector("#cidrInput").value);
  const output = document.querySelector("#subnetOutput");

  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some(n => !Number.isInteger(n) || n < 0 || n > 255) || cidr < 0 || cidr > 32) {
    output.innerHTML = '<span class="bad">Enter a valid IPv4 address and CIDR (0–32).</span>';
    return;
  }

  const ipNum = parts.reduce((a, n) => (a * 256 + n) >>> 0, 0);
  const mask = cidr === 0 ? 0 : (0xFFFFFFFF << (32 - cidr)) >>> 0;
  const network = (ipNum & mask) >>> 0;
  const broadcast = (network | (~mask >>> 0)) >>> 0;
  const toIp = num => [24,16,8,0].map(s => (num >>> s) & 255).join(".");
  const usable = cidr >= 31 ? (cidr === 31 ? 2 : 1) : Math.max(0, 2 ** (32 - cidr) - 2);

  output.innerHTML = `
    <div><span>Subnet mask</span><strong>${toIp(mask)}</strong></div>
    <div><span>Network IP</span><strong>${toIp(network)}</strong></div>
    <div><span>First usable</span><strong>${cidr >= 31 ? "Point-to-point rules apply" : toIp((network + 1) >>> 0)}</strong></div>
    <div><span>Last usable</span><strong>${cidr >= 31 ? "Point-to-point rules apply" : toIp((broadcast - 1) >>> 0)}</strong></div>
    <div><span>Broadcast</span><strong>${toIp(broadcast)}</strong></div>
    <div><span>Usable hosts</span><strong>${usable.toLocaleString()}</strong></div>`;
}

function toggleMobileNav() {
  document.body.classList.toggle("nav-open");
}

document.addEventListener("DOMContentLoaded", () => {
  populateCategories();
  renderCommands();
  renderWorkflow();
  ["commandSearch", "vendorFilter", "categoryFilter"].forEach(id =>
    document.querySelector("#" + id).addEventListener("input", renderCommands)
  );
  document.querySelector("#workflowType").addEventListener("change", e => renderWorkflow(e.target.value));
  document.querySelectorAll("nav a").forEach(link => link.addEventListener("click", () => document.body.classList.remove("nav-open")));
});
