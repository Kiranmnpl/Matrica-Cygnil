import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { Loader2, ShieldAlert, ShieldCheck, AlertTriangle } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar } from 'recharts';
import { useState } from "react";

interface SecurityPostureData {
  securityScore: number;
  scanSummary: {
    total: number;
    clean: number;
    suspicious: number;
    malicious: number;
  };
  lastUpdated: string;
  vulnerabilityDistribution: Record<string, number>;
  dailyTrends: {
    [key: string]: Array<{ date: string; count: number }>;
  };
  threatStats: Array<{ threatType: string; count: number }>;
  scanResultStats: Array<{ result: string; count: number }>;
  recommendations: string[];
}

export default function SecurityPosturePage() {
  const { toast } = useToast();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");

  const { data, isLoading, error, refetch } = useQuery<SecurityPostureData>({
    queryKey: ["/api/security-posture"],
    retry: 1,
  });

  if (error) {
    toast({
      title: "Error loading security posture",
      description: "There was a problem loading your security data. Please try again.",
      variant: "destructive",
    });
  }

  // Format data for charts
  const prepareVulnerabilityData = () => {
    if (!data?.vulnerabilityDistribution) return [];

    return Object.entries(data.vulnerabilityDistribution).map(([name, value]) => ({
      name,
      value
    }));
  };

  const prepareTrendData = (type: string) => {
    if (!data?.dailyTrends?.[type]) return [];
    return data.dailyTrends[type].map((item: { date: string; count: number }) => ({
      date: new Date(item.date).toLocaleDateString(),
      count: item.count
    }));
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#fa8072', '#af69ee', '#68b88e'];

  // Security score classification
  const getScoreClass = (score: number) => {
    if (score >= 90) return { color: 'text-green-500', icon: <ShieldCheck className="h-8 w-8 text-green-500" />, label: 'Excellent' };
    if (score >= 70) return { color: 'text-green-400', icon: <ShieldCheck className="h-8 w-8 text-green-400" />, label: 'Good' };
    if (score >= 50) return { color: 'text-yellow-400', icon: <AlertTriangle className="h-8 w-8 text-yellow-400" />, label: 'Fair' };
    return { color: 'text-red-500', icon: <ShieldAlert className="h-8 w-8 text-red-500" />, label: 'At Risk' };
  };

  const scoreClass = data?.securityScore ? getScoreClass(data.securityScore) :
    { color: 'text-gray-400', icon: <Loader2 className="h-8 w-8 animate-spin" />, label: 'Loading' };

  return (
    <div className="container mx-auto py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Security Posture Dashboard</h1>
        <Button onClick={() => refetch()} variant="outline" className="flex gap-2 items-center">
          <span>Refresh</span>
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <>
          {/* Security Score Overview */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-6">
            <Card className="col-span-1">
              <CardHeader className="pb-2">
                <CardTitle>Security Score</CardTitle>
                <CardDescription>Your overall security rating</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center">
                  <div className="text-5xl font-bold mb-2 flex items-center gap-3">
                    {scoreClass.icon}
                    <span className={scoreClass.color}>{data?.securityScore || 0}</span>
                  </div>
                  <div className={`text-xl ${scoreClass.color}`}>{scoreClass.label}</div>
                  <Progress
                    value={data?.securityScore || 0}
                    className="w-full mt-4"
                    indicatorClassName={`${data?.securityScore && data.securityScore >= 70 ? 'bg-green-500' : data?.securityScore && data.securityScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Scan Summary */}
            <Card className="col-span-1">
              <CardHeader className="pb-2">
                <CardTitle>Scan Summary</CardTitle>
                <CardDescription>Overview of your scan results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span>Total Scans:</span>
                    <span className="font-semibold">{data?.scanSummary?.total || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      Clean:
                    </span>
                    <span className="font-semibold">{data?.scanSummary?.clean || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      Suspicious:
                    </span>
                    <span className="font-semibold">{data?.scanSummary?.suspicious || 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      Malicious:
                    </span>
                    <span className="font-semibold">{data?.scanSummary?.malicious || 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Last Updated */}
            <Card className="col-span-1">
              <CardHeader className="pb-2">
                <CardTitle>Last Updated</CardTitle>
                <CardDescription>Time of last security assessment</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center justify-center h-full">
                  <p className="text-lg">
                    {data?.lastUpdated
                      ? new Date(data.lastUpdated).toLocaleString()
                      : "No data available"}
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* User Info */}
            <Card className="col-span-1">
              <CardHeader className="pb-2">
                <CardTitle>User Profile</CardTitle>
                <CardDescription>Your account information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span>Username:</span>
                    <span className="font-semibold">{user?.username || "Not available"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Account Type:</span>
                    <span className="font-semibold capitalize">{user?.subscriptionTier || "Free"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Scans Used:</span>
                    <span className="font-semibold">{user?.scansUsed || 0}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs for detailed information */}
          <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full md:w-auto grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="threats">Threat Analysis</TabsTrigger>
              <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-6">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Vulnerability Distribution */}
                <Card className="col-span-1">
                  <CardHeader>
                    <CardTitle>Vulnerability Types</CardTitle>
                    <CardDescription>Distribution of detected vulnerabilities</CardDescription>
                  </CardHeader>
                  <CardContent className="h-80">
                    {data?.vulnerabilityDistribution && Object.keys(data.vulnerabilityDistribution).length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={prepareVulnerabilityData()}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {prepareVulnerabilityData().map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Legend />
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <p className="text-muted-foreground">No vulnerability data available</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* 7-Day Trend */}
                <Card className="col-span-1">
                  <CardHeader>
                    <CardTitle>7-Day Scan Trend</CardTitle>
                    <CardDescription>Scan results over the past week</CardDescription>
                  </CardHeader>
                  <CardContent className="h-80">
                    {data?.dailyTrends ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                          data={[
                            ...prepareTrendData('clean').map(item => ({
                              ...item,
                              type: 'clean'
                            })),
                            ...prepareTrendData('suspicious').map(item => ({
                              ...item,
                              type: 'suspicious'
                            })),
                            ...prepareTrendData('malicious').map(item => ({
                              ...item,
                              type: 'malicious'
                            }))
                          ]}
                          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="date" />
                          <YAxis />
                          <Tooltip />
                          <Area type="monotone" dataKey="count" name="Clean" stroke="#22c55e" fill="#22c55e" />
                          <Area type="monotone" dataKey="count" name="Suspicious" stroke="#eab308" fill="#eab308" />
                          <Area type="monotone" dataKey="count" name="Malicious" stroke="#ef4444" fill="#ef4444" />
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <p className="text-muted-foreground">No trend data available</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Threats Tab */}
            <TabsContent value="threats" className="mt-6">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Threat Statistics */}
                <Card className="col-span-1">
                  <CardHeader>
                    <CardTitle>Threat Types</CardTitle>
                    <CardDescription>Common threats detected in your scans</CardDescription>
                  </CardHeader>
                  <CardContent className="h-80">
                    {data?.threatStats && data.threatStats.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={data.threatStats.map(item => ({
                            name: item.threatType || 'Unknown',
                            count: item.count
                          }))}
                          margin={{ top: 10, right: 30, left: 20, bottom: 40 }}
                        >
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" angle={-45} textAnchor="end" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="count" fill="#8884d8" />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <p className="text-muted-foreground">No threat statistics available</p>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Scan Result Statistics */}
                <Card className="col-span-1">
                  <CardHeader>
                    <CardTitle>Scan Results</CardTitle>
                    <CardDescription>Distribution of scan outcomes</CardDescription>
                  </CardHeader>
                  <CardContent className="h-80">
                    {data?.scanResultStats && data.scanResultStats.length > 0 ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={data.scanResultStats.map(item => ({
                              name: item.result,
                              value: item.count
                            }))}
                            cx="50%"
                            cy="50%"
                            labelLine
                            outerRadius={80}
                            fill="#8884d8"
                            dataKey="value"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {data.scanResultStats.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={
                                  entry.result === 'malicious' ? '#ef4444' :
                                    entry.result === 'suspicious' ? '#eab308' :
                                      '#22c55e'
                                }
                              />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex items-center justify-center h-full">
                        <p className="text-muted-foreground">No scan result statistics available</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Recommendations Tab */}
            <TabsContent value="recommendations" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Security Recommendations</CardTitle>
                  <CardDescription>Steps to improve your security posture</CardDescription>
                </CardHeader>
                <CardContent>
                  {data?.recommendations && data.recommendations.length > 0 ? (
                    <ul className="space-y-4">
                      {data.recommendations.map((recommendation, index) => (
                        <li key={index} className="flex gap-3 items-start">
                          <span className="mt-0.5 bg-primary/20 text-primary p-1 rounded-full">
                            <ShieldCheck className="h-4 w-4" />
                          </span>
                          <span>{recommendation}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="py-8 text-center">
                      <p className="text-muted-foreground">No recommendations available</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </>
      )}

      {/* Action Card */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Enhance Your Security</CardTitle>
          <CardDescription>Take proactive steps to secure your digital presence</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <Button className="flex items-center gap-2" onClick={() => window.location.href = "/scan/url"}>
              Scan URL
            </Button>
            <Button className="flex items-center gap-2" onClick={() => window.location.href = "/scan/file"}>
              Scan File
            </Button>
            <Button className="flex items-center gap-2" onClick={() => window.location.href = "/scan/image"}>
              Scan Image
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}