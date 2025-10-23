
export const renderPostForm = (container, state, post = null) => {
  const isEditing = state.currentPage === 'edit';
  
 
  if (isEditing && !post) {
    container.innerHTML = `<p style="color: red;">Lỗi: Không tìm thấy bài viết để sửa.</p>`;
    return;
  }
  
  const categories = ['Công nghệ', 'Du lịch', 'Ẩm thực', 'Đời sống', 'Khác'];
  

  const inputStyle = "width: 100%; padding: 8px; border: 1px solid #999; border-radius: 4px; box-sizing: border-box;";
  const labelStyle = "display: block; margin-bottom: 5px; font-weight: bold;";
  const errorStyle = "color: red; font-size: 0.9em; margin-top: 3px;";
  
  const pageHTML = `
    <div style="max-width: 600px; margin: 10px; padding: 15px; border: 1px solid #ccc; border-radius: 5px;">
      <h1 style="font-size: 1.8em; font-weight: bold; margin-bottom: 15px;">
        ${isEditing ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}
      </h1>
      
      <form id="post-form">
        <!-- Tiêu đề -->
        <div style="margin-bottom: 15px;">
          <label for="title" style="${labelStyle}">Tiêu đề</label>
          <input type="text" id="title" name="title" value="${post?.title || ''}" style="${inputStyle}">
          <p id="error-title" style="${errorStyle}"></p>
        </div>
        
        <!-- Tác giả -->
        <div style="margin-bottom: 15px;">
          <label for="author" style="${labelStyle}">Tác giả</label>
          <input type="text" id="author" name="author" value="${post?.author || ''}" style="${inputStyle}">
          <p id="error-author" style="${errorStyle}"></p>
        </div>
        
        <!-- URL Ảnh -->
        <div style="margin-bottom: 15px;">
          <label for="thumbnailUrl" style="${labelStyle}">URL Ảnh Thumbnail</label>
          <input type="text" id="thumbnailUrl" name="thumbnailUrl" value="${post?.thumbnailUrl || ''}" placeholder="https://example.com/image.png" style="${inputStyle}">
          <p id="error-thumbnailUrl" style="${errorStyle}"></p>
        </div>
        
        <!-- Thể loại -->
        <div style="margin-bottom: 15px;">
          <label for="category" style="${labelStyle}">Thể loại</label>
          <select id="category" name="category" style="${inputStyle}">
            ${categories.map(c => `<option ${c === (post?.category || 'Công nghệ') ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
          <!-- Không cần p báo lỗi cho select -->
        </div>
        
        <!-- Nội dung -->
        <div style="margin-bottom: 15px;">
          <label for="content" style="${labelStyle}">Nội dung bài viết</label>
          <textarea id="content" name="content" rows="10" style="${inputStyle}">${post?.content || ''}</textarea>
          <p id="error-content" style="${errorStyle}"></p>
        </div>
        
        <!-- Buttons -->
        <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #eee; text-align: right;">
          <button 
            type="button" 
            data-action="cancel-form" 
            style="padding: 8px 12px; border: none; border-radius: 4px; cursor: pointer; background-color: #eee; color: #333; margin-right: 5px;"
          >
            Hủy
          </button>
          <button 
            type="submit"
            style="padding: 8px 12px; border: none; border-radius: 4px; cursor: pointer; background-color: #007bff; color: white;"
          >
            ${isEditing ? 'Cập nhật' : 'Đăng bài'}
          </button>
        </div>
      </form>
    </div>
  `;
  
 
  container.innerHTML = pageHTML;
};