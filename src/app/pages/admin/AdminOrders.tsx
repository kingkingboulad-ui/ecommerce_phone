import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Eye } from 'lucide-react';

export const AdminOrders = () => {
  const orders = [
    { id: 'ORD-001', customer: 'John Doe', date: '2026-03-29', total: 1199, status: 'delivered', items: 1 },
    { id: 'ORD-002', customer: 'Jane Smith', date: '2026-03-28', total: 1099, status: 'shipped', items: 1 },
    { id: 'ORD-003', customer: 'Mike Johnson', date: '2026-03-27', total: 1598, status: 'processing', items: 2 },
    { id: 'ORD-004', customer: 'Sarah Williams', date: '2026-03-26', total: 999, status: 'pending', items: 1 },
    { id: 'ORD-005', customer: 'David Brown', date: '2026-03-25', total: 2398, status: 'delivered', items: 3 },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-500';
      case 'shipped':
        return 'bg-blue-500';
      case 'processing':
        return 'bg-yellow-500';
      case 'pending':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Orders Management</h1>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        {[
          { label: 'Total Orders', value: '1,245', color: 'from-blue-500 to-blue-600' },
          { label: 'Pending', value: '45', color: 'from-orange-500 to-orange-600' },
          { label: 'Processing', value: '78', color: 'from-yellow-500 to-yellow-600' },
          { label: 'Delivered', value: '1,122', color: 'from-green-500 to-green-600' },
        ].map((stat, index) => (
          <Card key={index} className="p-6">
            <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border">
              <tr>
                <th className="text-left p-4">Order ID</th>
                <th className="text-left p-4">Customer</th>
                <th className="text-left p-4">Date</th>
                <th className="text-left p-4">Items</th>
                <th className="text-left p-4">Total</th>
                <th className="text-left p-4">Status</th>
                <th className="text-right p-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} className="border-b border-border last:border-0">
                  <td className="p-4 font-semibold">{order.id}</td>
                  <td className="p-4">{order.customer}</td>
                  <td className="p-4 text-muted-foreground">{order.date}</td>
                  <td className="p-4">{order.items}</td>
                  <td className="p-4 font-semibold">${order.total}</td>
                  <td className="p-4">
                    <Badge className={getStatusColor(order.status)}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
