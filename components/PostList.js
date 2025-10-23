import { renderPostCard } from './PostCard.js'; 

export const renderPostList = (container, state) => {

  const filteredPosts = state.posts.filter((post) =>
    post.title.toLowerCase().includes(state.searchTerm.toLowerCase())
  );
  
  
  const listContentHTML = filteredPosts.length > 0
    ? `<div>
         ${filteredPosts.map(renderPostCard).join('')}
       </div>`
    : `<div style="text-align: center; padding: 20px; border: 1px solid #eee;">
         <h3>Không tìm thấy bài viết nào</h3>
         <p style="color: #555;">Không có bài viết nào khớp với tiêu đề "${state.searchTerm}".</p>
       </div>`;


  const pageHTML = `
    <div>
      <div style="margin-bottom: 1rem; padding: 10px; border: 1px solid #ccc; border-radius: 4px;">
        <input
          type="text"
          id="search-input"
          placeholder="Lọc theo tiêu đề bài viết..."
          value="${state.searchTerm}"
          style="padding: 8px; border: 1px solid #999; border-radius: 4px; width: 50%;"
        />
        <span style="margin-left: 15px; font-weight: bold;">
          Hiển thị ${filteredPosts.length} / ${state.posts.length} bài viết
        </span>
      </div>
      
      ${listContentHTML}
    </div>
  `;
  
  container.innerHTML = pageHTML;
};