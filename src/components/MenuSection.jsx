/* import React from 'react';
import '../styles/MenuSection.css';

const MenuSection = ({ title, items, id }) => {
  return (
    <section id={id} className="menu-section">
      <h2>{title}</h2>
      <div className="menu-items">
        {items.map((item, index) => (
          <div key={index} className="menu-item">
            <h3>{item.name}</h3>
            <p>${item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection; */


/* import React from 'react';
import '../styles/MenuSection.css';

const MenuSection = ({ title, items, id }) => {
  return (
    <section id={id} className="menu-section">
      <h2>{title}</h2>
      <div className="menu-cards">
        {items.map((item, index) => (
          <div key={index} className="menu-card">
            <div className="menu-card-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="menu-card-details">
              <h3>{item.name}</h3>
              <p>${item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MenuSection; */

import React, { useState, useEffect } from 'react';
import '../styles/MenuSection.css';

const MenuSection = ({ title, items, id }) => {
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section id={id} className="menu-section">
      <h2>{title}</h2>
      <div className="menu-cards">
        {items.map((item, index) => (
          <div key={index} className="menu-card" onClick={() => openModal(item)}>
            <div className="menu-card-image">
              <img src={item.image} alt={item.name} />
            </div>
            <div className="menu-card-details">
              <h3>{item.name}</h3>
              <p>${item.price}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {isModalOpen && selectedItem && (
        <div className={`modal-overlay ${isModalOpen ? 'active' : ''}`} onClick={closeModal}>
          <div className="modal-content">
            <button className="close-modal" onClick={closeModal}>×</button>
            <div className="modal-image">
              <img src={selectedItem.image} alt={selectedItem.name} />
            </div>
            <div className="modal-details">
              <h3>{selectedItem.name}</h3>
              <p>{selectedItem.description || 'Delicioso platillo de nuestra cocina italiana.'}</p>
              <p className="price">${selectedItem.price}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default MenuSection;


