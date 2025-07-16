// קובץ: OrderDetailsTable.tsx

import React from 'react';
import { useTranslation } from 'react-i18next';
import OrderRow from './OrderRow';
import './OrderTable.css';

// הגדרת טיפוס הנתונים
interface Order {
  orderNumber: number;
  customerName: string;
  phone: string;
  passengersSail: number;
  passengersActivity: number;
  currency: string;
  paymentType: 'credit' | 'cash' | 'transfer' | 'bit';
  commentsKey: 'none' | 'payment_due' | 'large_group' | 'equipment_only';
}

// נתונים לדוגמה
const MOCK_ORDERS: Order[] = [
  { orderNumber: 501, customerName: 'דני כהן', phone: '050-1234567', passengersSail: 4, passengersActivity: 3, currency: 'ש"ח', paymentType: 'credit', commentsKey: 'none' },
  { orderNumber: 502, customerName: 'שרה לוי', phone: '052-9876543', passengersSail: 2, passengersActivity: 2, currency: 'ש"ח', paymentType: 'cash', commentsKey: 'payment_due' },
  { orderNumber: 503, customerName: 'אלי מזרחי', phone: '054-1112233', passengersSail: 8, passengersActivity: 0, currency: 'ש"ח', paymentType: 'transfer', commentsKey: 'large_group' },
  { orderNumber: 504, customerName: 'מירב לוי', phone: '058-7654321', passengersSail: 0, passengersActivity: 1, currency: 'ש"ח', paymentType: 'bit', commentsKey: 'equipment_only' },
];

const OrderDetailsTable: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="orders-card">
      <div className="card-header">
        {/* שימוש ב-flexbox כדי למקם את הכותרת והאייקון */}
        <div className="title-container">
          <h2 className="card-title">{t('shipmentOrders.pageTitle')}</h2>
          {/* הוספת אייקון SVG */}
          <svg
            className="header-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </div>
      </div>

      <div className="table-container">
        <table className="orders-table">
          <thead>
            <tr className="table-header">
              <th>{t('shipmentOrders.orderNumber')}</th>
              <th>{t('shipmentOrders.customerName')}</th>
              <th>{t('shipmentOrders.phone')}</th>
              <th>{t('shipmentOrders.passengersSail')}</th>
              <th>{t('shipmentOrders.passengersActivity')}</th>
              <th>{t('shipmentOrders.finalPrice')}</th>
              <th>{t('shipmentOrders.paymentType')}</th>
              <th>{t('shipmentOrders.comments')}</th>
              <th>{t('shipmentOrders.actions')}</th>
            </tr>
          </thead>
          <tbody className="table-body">
            {MOCK_ORDERS.map((order) => (
              <OrderRow key={order.orderNumber} order={order} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderDetailsTable;