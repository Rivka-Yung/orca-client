import React from 'react';
import { useTranslation } from 'react-i18next';
import { type Booking } from './types';
import './OrderTable.css';

interface OrderRowProps {
  order: Booking;
}

const OrderRow: React.FC<OrderRowProps> = ({ order }) => {
  const { t } = useTranslation();

  const formatOrderValue = (
    value: any,
    type: 'text' | 'number' | 'price'| 'phone'
  ): string => {
    if (value === null || value === undefined || value === '') {
      if (type === 'number' || type === 'price') return '0';
      return '-';
    }

    switch (type) {
      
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
          return `${priceValue.toFixed(2)} ₪`; 
          // return `${priceValue.toFixed(2)} ${order.currency}`;

        }


      case 'text':
      default:
        return String(value);
    }
  };

  return (
    <tr className="table-row">
      <td data-label={t('shipmentOrders.orderNumber')}>{formatOrderValue(order.booking_id, 'text')}</td>
      <td data-label={t('shipmentOrders.customerName')}>{formatOrderValue(order.name, 'text')}</td>
      <td data-label={t('shipmentOrders.phone')}>{formatOrderValue(order.phone, 'phone')}</td>
      <td data-label={t('shipmentOrders.passengersSail')} className="text-center">{formatOrderValue(order.num_people_sail, 'number')}</td>
      <td data-label={t('shipmentOrders.passengersActivity')} className="text-center">{formatOrderValue(order.num_people_activity, 'number')}</td>
      <td data-label={t('shipmentOrders.finalPrice')}>{formatOrderValue(order.final_price, 'price')}</td>
      <td data-label={t('shipmentOrders.paymentType')}>{formatOrderValue(order.payment_type, 'text')}</td>
      <td data-label={t('shipmentOrders.comments')} className="comment-cell">{order.note}</td>
      <td data-label={t('shipmentOrders.actions')}>
        <div className="actions-container">
          <button className="action-button view-button">{t('shipmentOrders.view')}</button>
        </div>
      </td>
    </tr>
  );
};

export default OrderRow;