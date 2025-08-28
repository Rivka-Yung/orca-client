import React from 'react';
import { useTranslation } from 'react-i18next';
import OrderRow from './OrderRow';
import { HiOutlineExternalLink } from 'react-icons/hi';
import './OrderTable.css';

interface Order {
  orderNumber: number;
  customerName: string;
  phone: string | null;
  passengersSail: number;
  passengersActivity: number;
  orderDate: string | null; 
  finalPrice: number;    
  currency: string;
  paymentType: 'credit' | 'cash' | 'transfer' | 'bit';
  commentsKey: 'none' | 'payment_due' | 'large_group' | 'equipment_only';
}

const MOCK_ORDERS: Order[] = [
  { orderNumber: 501, customerName: 'דני כהן', phone: '050-1234567', passengersSail: 4, passengersActivity: 3, orderDate: '2025-07-10', finalPrice: 450, currency: 'ש"ח', paymentType: 'credit', commentsKey: 'none' },
  { orderNumber: 502, customerName: 'שרה לוי', phone: '052-9876543', passengersSail: 2, passengersActivity: 2, orderDate: '2025-07-11', finalPrice: 300, currency: 'ש"ח', paymentType: 'cash', commentsKey: 'payment_due' },
  { orderNumber: 503, customerName: 'אלי מזרחי', phone: '054-1112233', passengersSail: 8, passengersActivity: 0, orderDate: '2025-07-12', finalPrice: 800, currency: 'ש"ח', paymentType: 'transfer', commentsKey: 'large_group' },
  { orderNumber: 504, customerName: '', phone: null, passengersSail: -1, passengersActivity: 0, orderDate: null, finalPrice: -100, currency: 'ש"ח', paymentType: 'bit', commentsKey: 'equipment_only' },
];

const OrderDetailsTable: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="orders-card">
      <div className="card-header">
        <div className="title-container">
          <HiOutlineExternalLink className="header-icon" />
          <h2 className="card-title">{t('shipmentOrders.pageTitle')}</h2>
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
              <th>{t('shipmentOrders.orderDate')}</th>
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