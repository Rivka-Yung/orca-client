// קובץ: OrderRow.tsx

import React from 'react';
import { useTranslation } from 'react-i18next';
import './OrderTable.css';

// ... (הגדרות ה-interface נשארות זהות)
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

interface OrderRowProps {
  order: Order;
}


const OrderRow: React.FC<OrderRowProps> = ({ order }) => {
  const { t } = useTranslation();

  return (
    <tr className="table-row">
      {/* ✅ שינוי: הוספת data-label לכל תא עם התרגום המתאים */}
      <td data-label={t('shipmentOrders.orderNumber')}>{order.orderNumber}</td>
      <td data-label={t('shipmentOrders.customerName')}>{order.customerName}</td>
      <td data-label={t('shipmentOrders.phone')}>{order.phone}</td>
      <td data-label={t('shipmentOrders.passengersSail')} className="text-center">{order.passengersSail}</td>
      <td data-label={t('shipmentOrders.passengersActivity')} className="text-center">{order.passengersActivity}</td>
      <td data-label={t('shipmentOrders.finalPrice')}>{order.currency}</td>
      <td data-label={t('shipmentOrders.paymentType')}>{t(`shipmentOrders.paymentTypes.${order.paymentType}`)}</td>
      <td data-label={t('shipmentOrders.comments')} className="comment-cell">{t(`shipmentOrders.commentsText.${order.commentsKey}`)}</td>
      <td data-label={t('shipmentOrders.actions')}>
        <div className="actions-container">
          <button className="action-button view-button">{t('shipmentOrders.view')}</button>
        </div>
      </td>
    </tr>
  );
};

export default OrderRow;