import React from 'react';
import { useTranslation } from 'react-i18next';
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

interface OrderRowProps {
  order: Order;
}

const OrderRow: React.FC<OrderRowProps> = ({ order }) => {
  const { t } = useTranslation();

  const formatOrderValue = (
    value: any,
    type: 'text' | 'number' | 'price' | 'date' | 'phone'
  ): string => {
    if (value === null || value === undefined || value === '') {
      if (type === 'number' || type === 'price') return '0';
      return '-';
    }

    switch (type) {
      case 'date':
        try {
          const date = new Date(value);
          if (isNaN(date.getTime())) return '-';
          const day = date.getDate().toString().padStart(2, '0');
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const year = date.getFullYear();
          return `${day}/${month}/${year}`;
        } catch {
          return '-';
        }

      case 'phone':
        if (typeof value !== 'string') return '-';

        // מסיר תווים לא מספריים (כמו רווחים, מקפים, סוגריים)
        const digitsOnly = value.replace(/\D/g, '');

        // בודק שאורך המספר הוא 9 או 10 ספרות
        if (digitsOnly.length < 9 || digitsOnly.length > 10) return '-';
        return digitsOnly;

      case 'number':
        {
          let numValue = Number(value);
          if (isNaN(numValue) || numValue < 0) {
            numValue = 0;
          }
          const rounded = Math.floor(numValue); 
          return rounded.toString();
        }

      case 'price':
        {
          let priceValue = Number(value);
          if (isNaN(priceValue) || priceValue < 0) {
            priceValue = 0;
          }
          return `${priceValue.toFixed(2)} ${order.currency}`;
        }


      case 'text':
      default:
        return String(value);
    }
  };

  const commentText = t(`shipmentOrders.commentsText.${order.commentsKey}`);

  return (
    <tr className="table-row">
      <td data-label={t('shipmentOrders.orderNumber')}>{formatOrderValue(order.orderNumber, 'text')}</td>
      <td data-label={t('shipmentOrders.customerName')}>{formatOrderValue(order.customerName, 'text')}</td>
      <td data-label={t('shipmentOrders.phone')}>{formatOrderValue(order.phone, 'phone')}</td>
      <td data-label={t('shipmentOrders.passengersSail')} className="text-center">{formatOrderValue(order.passengersSail, 'number')}</td>
      <td data-label={t('shipmentOrders.passengersActivity')} className="text-center">{formatOrderValue(order.passengersActivity, 'number')}</td>
      <td data-label={t('shipmentOrders.orderDate')}>{formatOrderValue(order.orderDate, 'date')}</td>
      <td data-label={t('shipmentOrders.finalPrice')}>{formatOrderValue(order.finalPrice, 'price')}</td>
      <td data-label={t('shipmentOrders.paymentType')}>{t(`shipmentOrders.paymentTypes.${order.paymentType}`)}</td>
      <td data-label={t('shipmentOrders.comments')} className="comment-cell">{commentText}</td>
      <td data-label={t('shipmentOrders.actions')}>
        <div className="actions-container">
          <button className="action-button view-button">{t('shipmentOrders.view')}</button>
        </div>
      </td>
    </tr>
  );
};

export default OrderRow;