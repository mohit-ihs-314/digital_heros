
import jsPDF from "jspdf";

type Order = {
  id: string;
  product_name: string;
  quantity: number;
  width: number;
  height: number;
  material: string;
  orientation: string;
  total: number;
  status: string;
  created_at: string;
};

export function generateOrderPDF(order: Order) {
  const pdf = new jsPDF();

  pdf.setFontSize(22);
  pdf.text("DIGITAL HEROES", 20, 25);

  pdf.setFontSize(11);
  pdf.text("Order Confirmation", 20, 35);

  pdf.line(20, 42, 190, 42);

  pdf.setFontSize(12);

  const details = [
    ["Order ID", order.id],
    ["Product", order.product_name],
    ["Quantity", String(order.quantity)],
    ["Width", `${order.width} mm`],
    ["Height", `${order.height} mm`],
    ["Material", order.material],
    ["Orientation", order.orientation],
    ["Total", `Rs. ${Number(order.total).toFixed(2)}`],
    ["Status", order.status],
    ["Order Date", new Date(order.created_at).toLocaleDateString("en-IN")],
  ];

  let y = 55;

  details.forEach(([label, value]) => {
    pdf.setFont("helvetica", "bold");
    pdf.text(`${label}:`, 20, y);

    pdf.setFont("helvetica", "normal");
    pdf.text(String(value), 75, y);

    y += 12;
  });

  pdf.line(20, y + 5, 190, y + 5);

  pdf.setFontSize(10);
  pdf.text(
    "Thank you for choosing Digital Heroes.",
    20,
    y + 18
  );

  pdf.save(`Digital-Heroes-Order-${order.id}.pdf`);
}
