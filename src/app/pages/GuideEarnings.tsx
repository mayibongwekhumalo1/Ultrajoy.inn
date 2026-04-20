import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle2,
  Calendar,
  Download,
  CreditCard,
} from "lucide-react";

const mockTransactions = [
  {
    id: 1,
    date: "April 18, 2026",
    booking: "Big Five Safari - David Martinez",
    amount: "$1,500",
    status: "completed",
    payoutDate: "April 25, 2026",
  },
  {
    id: 2,
    date: "April 16, 2026",
    booking: "3-Day Serengeti Safari - Lisa Anderson",
    amount: "$2,400",
    status: "completed",
    payoutDate: "April 23, 2026",
  },
  {
    id: 3,
    date: "April 14, 2026",
    booking: "Wildlife Photography Tour - Jennifer Lee",
    amount: "$1,200",
    status: "pending",
    payoutDate: "April 21, 2026",
  },
  {
    id: 4,
    date: "April 12, 2026",
    booking: "Sunset Game Drive - Robert Wilson",
    amount: "$800",
    status: "pending",
    payoutDate: "April 19, 2026",
  },
  {
    id: 5,
    date: "April 10, 2026",
    booking: "Morning Safari - Patricia Brown",
    amount: "$600",
    status: "completed",
    payoutDate: "April 17, 2026",
  },
  {
    id: 6,
    date: "April 8, 2026",
    booking: "3-Day Ngorongoro Tour - James Taylor",
    amount: "$2,100",
    status: "completed",
    payoutDate: "April 15, 2026",
  },
];

const monthlyEarnings = [
  { month: "January", amount: 8500 },
  { month: "February", amount: 9200 },
  { month: "March", amount: 10800 },
  { month: "April", amount: 8600 },
];

export function GuideEarnings() {
  const totalEarnings = mockTransactions
    .filter((t) => t.status === "completed")
    .reduce((acc, t) => acc + parseFloat(t.amount.replace("$", "").replace(",", "")), 0);

  const pendingPayouts = mockTransactions
    .filter((t) => t.status === "pending")
    .reduce((acc, t) => acc + parseFloat(t.amount.replace("$", "").replace(",", "")), 0);

  const thisMonthEarnings = monthlyEarnings[monthlyEarnings.length - 1].amount;
  const lastMonthEarnings = monthlyEarnings[monthlyEarnings.length - 2].amount;
  const growthPercent = (
    ((thisMonthEarnings - lastMonthEarnings) / lastMonthEarnings) *
    100
  ).toFixed(1);

  const getStatusColor = (status: string) => {
    return status === "completed"
      ? "bg-green-100 text-green-800 hover:bg-green-100"
      : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Earnings</h1>
          <p className="text-gray-600">Track your income and payouts</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-l-4 border-l-[#E67E22]">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardDescription>Total Earnings</CardDescription>
              <DollarSign className="w-5 h-5 text-[#E67E22]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${totalEarnings.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">All time</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardDescription>This Month</CardDescription>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${thisMonthEarnings.toLocaleString()}</div>
            <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {growthPercent > "0" ? "+" : ""}
              {growthPercent}% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardDescription>Pending Payouts</CardDescription>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${pendingPayouts.toLocaleString()}</div>
            <p className="text-xs text-gray-500 mt-1">
              {mockTransactions.filter((t) => t.status === "pending").length} transactions
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardDescription>Completed</CardDescription>
              <CheckCircle2 className="w-5 h-5 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {mockTransactions.filter((t) => t.status === "completed").length}
            </div>
            <p className="text-xs text-gray-500 mt-1">Total transactions</p>
          </CardContent>
        </Card>
      </div>

      {/* Monthly Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Performance</CardTitle>
          <CardDescription>Your earnings over the last 4 months</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {monthlyEarnings.map((month, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{month.month}</span>
                  <span className="text-sm font-bold">${month.amount.toLocaleString()}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-[#E67E22] h-2 rounded-full"
                    style={{
                      width: `${(month.amount / Math.max(...monthlyEarnings.map((m) => m.amount))) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
          <CardDescription>Your recent bookings and payouts</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="mb-6">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Date
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Booking
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Amount
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Payout Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockTransactions.map((transaction) => (
                      <tr
                        key={transaction.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            {transaction.date}
                          </div>
                        </td>
                        <td className="py-4 px-4 text-sm">{transaction.booking}</td>
                        <td className="py-4 px-4">
                          <span className="font-semibold text-[#E67E22]">
                            {transaction.amount}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <Badge className={getStatusColor(transaction.status)}>
                            {transaction.status === "completed" ? (
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                            ) : (
                              <Clock className="w-3 h-3 mr-1" />
                            )}
                            {transaction.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4 text-sm text-gray-600">
                          {transaction.payoutDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-4">
                {mockTransactions.map((transaction) => (
                  <Card key={transaction.id}>
                    <CardContent className="pt-6">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-semibold mb-1">{transaction.booking}</p>
                            <p className="text-sm text-gray-600 flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {transaction.date}
                            </p>
                          </div>
                          <Badge className={getStatusColor(transaction.status)}>
                            {transaction.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                          <span className="text-sm text-gray-600">Amount</span>
                          <span className="font-bold text-lg text-[#E67E22]">
                            {transaction.amount}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Payout Date</span>
                          <span className="text-sm font-medium">{transaction.payoutDate}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="completed">
              <div className="md:hidden space-y-4">
                {mockTransactions
                  .filter((t) => t.status === "completed")
                  .map((transaction) => (
                    <Card key={transaction.id}>
                      <CardContent className="pt-6">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold mb-1">{transaction.booking}</p>
                              <p className="text-sm text-gray-600">{transaction.date}</p>
                            </div>
                            <Badge className={getStatusColor(transaction.status)}>
                              {transaction.status}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t">
                            <span className="text-sm text-gray-600">Amount</span>
                            <span className="font-bold text-lg text-[#E67E22]">
                              {transaction.amount}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>

            <TabsContent value="pending">
              <div className="md:hidden space-y-4">
                {mockTransactions
                  .filter((t) => t.status === "pending")
                  .map((transaction) => (
                    <Card key={transaction.id}>
                      <CardContent className="pt-6">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold mb-1">{transaction.booking}</p>
                              <p className="text-sm text-gray-600">{transaction.date}</p>
                            </div>
                            <Badge className={getStatusColor(transaction.status)}>
                              {transaction.status}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between pt-3 border-t">
                            <span className="text-sm text-gray-600">Amount</span>
                            <span className="font-bold text-lg text-[#E67E22]">
                              {transaction.amount}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Expected Payout</span>
                            <span className="text-sm font-medium">
                              {transaction.payoutDate}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Payment Method */}
      <Card>
        <CardHeader>
          <CardTitle>Payment Method</CardTitle>
          <CardDescription>How you receive your earnings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#E67E22] rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="font-semibold">Bank Account</p>
                <p className="text-sm text-gray-600">•••• •••• •••• 4242</p>
              </div>
            </div>
            <Button variant="outline">Change</Button>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Payouts are processed weekly. Funds typically arrive within 2-5 business days.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
