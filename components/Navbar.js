
export const renderNavbar = (container, state) => {
  const getLinkClass = (page) => (
    state.currentPage === page
      ? 'active'
      : ''
  );
  
 
  const navbarHTML = `
    <nav style="background-color: #f0f0f0; padding: 10px; border-bottom: 1px solid #ccc;">
      <button data-action="navigate" data-page="list" style="font-size: 1.2em; font-weight: bold; border: none; background: none; cursor: pointer;">
        Blog Quản Lý
      </button>
      <span style="margin-left: 10px;">
        (${state.posts.length} bài viết)
      </span>
      
      <div style="float: right;">
        <button data-action="navigate" data-page="list" class="${getLinkClass('list')}" style="margin-right: 10px; border: none; background: none; cursor: pointer;">
          Trang chủ
        </button>
        <button data-action="navigate" data-page="create" style="background-color: green; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">
          Viết bài mới
        </button>
      </div>
    </nav>
  `;
  
  container.innerHTML = navbarHTML;
};