export type Device = {
  id: string;
  name: string;
  type: 'TV' | 'Laptop' | 'Smartphone' | 'Game Console' | 'Smart Speaker' | 'Other';
  macAddress: string;
  ipAddress: string;
  status: 'Online' | 'Offline';
  upload: number; // in Mbps
  download: number; // in Mbps
  priority: 'High' | 'Normal' | 'Low';
};

export type TrafficDataPoint = {
  time: string;
  upload: number;
  download: number;
};

export type Anomaly = {
  id: string;
  description: string;
  severity: 'High' | 'Medium' | 'Low';
  timestamp: string;
  recommendation: string;
};

export const devices: Device[] = [
  { id: '1', name: 'Samsung TV', type: 'TV', macAddress: '00:1A:2B:3C:4D:5E', ipAddress: '192.168.1.101', status: 'Online', upload: 1.2, download: 15.8, priority: 'High' },
  { id: '2', name: 'MacBook Pro', type: 'Laptop', macAddress: 'F8:E7:B3:A1:C9:2D', ipAddress: '192.168.1.102', status: 'Online', upload: 25.4, download: 88.2, priority: 'High' },
  { id: '3', name: 'iPhone 15 Pro', type: 'Smartphone', macAddress: 'A1:B2:C3:D4:E5:F6', ipAddress: '192.168.1.103', status: 'Online', upload: 5.6, download: 45.1, priority: 'Normal' },
  { id: '4', name: 'PlayStation 5', type: 'Game Console', macAddress: '12:34:56:78:90:AB', ipAddress: '192.168.1.104', status: 'Online', upload: 8.9, download: 120.3, priority: 'High' },
  { id: '5', name: 'Google Home', type: 'Smart Speaker', macAddress: 'CD:EF:01:23:45:67', ipAddress: '192.168.1.105', status: 'Online', upload: 0.5, download: 2.1, priority: 'Low' },
  { id: '6', name: 'Work Laptop', type: 'Laptop', macAddress: '98:76:54:32:10:FE', ipAddress: '192.168.1.106', status: 'Offline', upload: 0, download: 0, priority: 'Normal' },
  { id: '7', name: 'Android Tablet', type: 'Smartphone', macAddress: '55:66:77:88:99:AA', ipAddress: '192.168.1.107', status: 'Online', upload: 2.1, download: 22.7, priority: 'Normal' },
];

export const getNetworkStats = () => {
  const onlineDevices = devices.filter(d => d.status === 'Online');
  const totalDownload = onlineDevices.reduce((sum, d) => sum + d.download, 0);
  const totalUpload = onlineDevices.reduce((sum, d) => sum + d.upload, 0);
  
  return {
    onlineDevices: onlineDevices.length,
    totalDevices: devices.length,
    totalDownload: parseFloat(totalDownload.toFixed(1)),
    totalUpload: parseFloat(totalUpload.toFixed(1)),
    latency: Math.floor(Math.random() * 20) + 10, // ms
    status: totalDownload > 200 ? 'Congested' : 'Optimal',
  };
};


export const getTrafficData = (points = 10): TrafficDataPoint[] => {
  const data: TrafficDataPoint[] = [];
  const now = new Date();
  for (let i = points - 1; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5000); // every 5 seconds
    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit'}),
      upload: parseFloat((Math.random() * 30 + 5).toFixed(1)),
      download: parseFloat((Math.random() * 150 + 20).toFixed(1)),
    });
  }
  return data;
};

export const anomalies: Anomaly[] = [
    { id: '1', description: 'Unrecognized device connected from IP 192.168.1.250', severity: 'High', timestamp: '2023-10-27 10:45:12', recommendation: 'Block MAC address and investigate device.' },
    { id: '2', description: 'Multiple failed login attempts on router admin panel', severity: 'Medium', timestamp: '2023-10-27 09:30:05', recommendation: 'Change admin password and enable 2FA.' },
    { id: '3', description: 'Unusual outbound traffic to a known malicious IP', severity: 'High', timestamp: '2023-10-26 23:15:40', recommendation: 'Isolate the source device (MacBook Pro) and run a malware scan.' },
    { id: '4', description: 'Port scan detected from an external IP', severity: 'Low', timestamp: '2023-10-26 18:02:11', recommendation: 'Firewall has blocked the IP. Monitor for further attempts.' },
];
