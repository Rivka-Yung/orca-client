import React from 'react';
import './BoatCard.css'; // אם תרצה, או תשתמש באותו קובץ CSS של BoatCard

type SailInfoProps = {
  departureTime: string;
  activityType: string;
  customerType: string;
  peopleInActivity: number;
  peopleInSail: number;
};

const SailInfo: React.FC<SailInfoProps> = ({
  departureTime,
  activityType,
  customerType,
  peopleInActivity,
  peopleInSail
}) => {
  return (
    <div className="sail-info-row">
      <div className="sail-info">
        <div><strong>שעת יציאה: </strong> {departureTime}</div>
        <div><strong>סוג לקוח: </strong> {customerType}</div>
        <div className={`activity-tag ${activityType}`}>
          <strong>סוג שיט: </strong> {activityType}
        </div>
      </div>
      <div className="people-info">
        <div><strong>אנשים בפעילות:</strong> {peopleInActivity}</div>
        <div><strong>אנשים בשיט:</strong> {peopleInSail}</div>
      </div>
    </div>
  );
};

export default SailInfo;
