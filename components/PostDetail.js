import { formatDate } from '../utils.js';


export const renderPostDetail = (container, post) => {

  if (!post) {
    container.innerHTML = `<p style="color: red;">Lỗi: Không tìm thấy bài viết.</p>`;
    return;
  }
  

  const contentHTML = post.content.replace(/\n/g, '<br>');
  
  const pageHTML = `
    <div style="margin: 10px; padding: 15px; border: 1px solid #ccc; border-radius: 5px;">
      
      <img 
        style="width: 100%; height: auto; max-height: 400px; object-fit: cover;" 
        src="${post.thumbnailUrl}" 
        alt="${post.title}"
        onerror="this.onerror=null; this.src='https://placehold.co/800x400/ccc/ffffff?text=Image+Error';"
      >
      
      <div style="padding: 10px 0;">
        <small style="color: blue; text-transform: uppercase;">${post.category}</small>
        
        <h1 style="font-size: 2em; margin-top: 5px;">${post.title}</h1>
        
        <p style="font-size: 0.9em; color: #555; margin-top: 10px;">
          Tác giả: <strong>${post.author}</strong> &bull; Ngày đăng: ${formatDate(post.createdAt)}
        </p>
        
        <div style="margin-top: 20px; line-height: 1.6;">
          ${contentHTML}
        </div>
        
        <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #eee; overflow: auto;">
          <button 
            data-action="navigate" 
            data-page="list"
            style="background-color: #555; color: white; border: none; padding: 8px 12px; cursor: pointer; border-radius: 4px;"
          >
            &larr; Quay lại danh sách
          </button>
          
          <div style="float: right;">
            <button 
              data-action="navigate" 
              data-page="edit" 
              data-id="${post.id}"
              style="background-color: #f0ad4e; color: white; border: none; padding: 8px 12px; cursor: pointer; border-radius: 4px; margin-right: 5px;"
            >
              Chỉnh sửa
            </button>
            <button 
              data-action="delete" 
              data-id="${post.id}" 
              data-redirect="true"
              style="background-color: #d9534f; color: white; border: none; padding: 8px 12px; cursor: pointer; border-radius: 4px;"
            >
              Xóa bài viết
            </button>
          </div>
        </div>
        
      </div>
    </div>
  `;
  container.innerHTML = pageHTML;
};