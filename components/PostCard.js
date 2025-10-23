import { formatDate } from '../context/constants';


export const renderPostCard = (post) => {
  // Logic cắt ngắn nội dung, giữ nguyên
  const shortContent = post.content.length > 100
    ? post.content.substring(0, 100) + '...'
    : post.content;
    

  return `
    <div style="border: 1px solid #ddd; border-radius: 4px; margin-bottom: 1rem; overflow: hidden;">
      
      <img 
        style="width: 100%; height: 200px; object-fit: cover;" 
        src="${post.thumbnailUrl}" 
        alt="${post.title}" 
        onerror="this.onerror=null; this.src='https://placehold.co/600x400/ccc/ffffff?text=Image+Error';"
      >
      
      <div style="padding: 15px;">
        <small style="color: #007bff;">${post.category}</small>
        
        <h3 style="font-size: 1.25rem; font-weight: bold; margin-top: 5px; margin-bottom: 5px;">
          ${post.title}
        </h3>
        
        <p style="font-size: 0.9rem; color: #555;">
          bởi <strong>${post.author}</strong> - <span style="color: #777;">${formatDate(post.createdAt)}</span>
        </p>
        
        <p style="margin-top: 10px;">
          ${shortContent}
        </p>
        
        <div style="margin-top: 15px; overflow: hidden;">
          <button 
            data-action="navigate" 
            data-page="detail" 
            data-id="${post.id}"
            style="cursor: pointer; color: blue; background: none; border: none; padding: 0; font-weight: bold;"
          >
            Đọc thêm &rarr;
          </button>
          
          <button 
            data-action="delete" 
            data-id="${post.id}" 
            title="Xóa bài viết"
            style="cursor: pointer; color: red; background: none; border: none; float: right;"
          >
            [Xóa]
          </button>
        </div>
      </div>
    </div>
  `;
};