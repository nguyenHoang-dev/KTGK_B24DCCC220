
export const closeModal = (container) => {

  container.innerHTML = '';
};


export const showConfirmModal = (container, title, message, onConfirm) => {
  

  const backdropStyle = `
    position: fixed; 
    top: 0; 
    left: 0; 
    width: 100%; 
    height: 100%; 
    background-color: rgba(0, 0, 0, 0.5); 
    display: flex; 
    align-items: center; 
    justify-content: center; 
    z-index: 1000;
  `;
  
  const modalStyle = `
    background-color: white; 
    border-radius: 5px; 
    padding: 20px; 
    max-width: 400px; 
    width: 90%;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  `;
  
  const titleStyle = `
    font-size: 1.25rem; 
    font-weight: bold; 
    color: #333;
  `;
  
  const messageStyle = `
    margin-top: 10px; 
    font-size: 1rem; 
    color: #555;
  `;
  
  const buttonContainerStyle = `
    margin-top: 20px; 
    text-align: right;
  `;
  
  const buttonBaseStyle = `
    padding: 8px 15px; 
    border: none; 
    border-radius: 4px; 
    cursor: pointer; 
    font-weight: bold; 
    margin-left: 8px;
  `;
  
  const cancelBtnStyle = `
    background-color: #eee; 
    color: #333;
  `;
  
  const confirmBtnStyle = `
    background-color: #d9534f; 
    color: white;
  `;

 
  const modalHTML = `
    <div style="${backdropStyle}">
      <div style="${modalStyle}">
        <h3 style="${titleStyle}">${title}</h3>
        <p style="${messageStyle}">${message}</p>
        <div style="${buttonContainerStyle}">
          <button data-action="modal-cancel" style="${buttonBaseStyle} ${cancelBtnStyle}">
            Hủy
          </button>
          <button data-action="modal-confirm" style="${buttonBaseStyle} ${confirmBtnStyle}">
            Xác nhận Xóa
          </button>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = modalHTML;
  

  container.querySelector('[data-action="modal-cancel"]').addEventListener('click', () => closeModal(container));
  container.querySelector('[data-action="modal-confirm"]').addEventListener('click', () => {
    onConfirm();
    closeModal(container); 
  });
};