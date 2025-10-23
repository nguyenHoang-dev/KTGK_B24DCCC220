import React, { useState } from "react";
import Navbar from "./components/Navbar.js";
import PostList from "./components/PostList.js";
import PostDetail from "./components/PostDetail.js";
import PostForm from "./components/PostForm.js";


function App() {
  const [state, setState] = useState({
    posts: [],
    currentPage: "list",
    currentPostId: null,
  });

  const onNavigate = (page, id = null) => {
    setState((s) => ({ ...s, currentPage: page, currentPostId: id }));
  };

  const onNotify = (msg, type = "info") => {
    const container = document.getElementById("notification-container");
    if (!container) return;
    container.textContent = msg;
    container.className = "px-4 py-2 rounded bg-green-500 text-white";
    setTimeout(() => {
      container.textContent = "";
      container.className = "";
    }, 3000);
  };

  const onSave = (posts) => {
    setState((s) => ({ ...s, posts }));
    try {
      localStorage.setItem("posts", JSON.stringify(posts));
    } catch (e) {}
  };

  function handleFormSubmit(e, currentState, navigate, notify, save) {
    e.preventDefault();
    const form = e.target;
    const formData = {
      title: form.title.value,
      author: form.author.value,
      thumbnailUrl: form.thumbnailUrl.value,
      content: form.content.value,
      category: form.category.value,
    };

    let isValid = true;

    document.getElementById("error-title").textContent = "";
    document.getElementById("error-author").textContent = "";
    document.getElementById("error-thumbnailUrl").textContent = "";
    document.getElementById("error-content").textContent = "";

    if (!formData.title || formData.title.length < 10) {
      document.getElementById("error-title").textContent =
        "Tiêu đề là bắt buộc và phải có ít nhất 10 ký tự.";
      isValid = false;
    }
    if (!formData.author || formData.author.length < 3) {
      document.getElementById("error-author").textContent =
        "Tác giả là bắt buộc và phải có ít nhất 3 ký tự.";
      isValid = false;
    }
    if (!formData.content || formData.content.length < 50) {
      document.getElementById("error-content").textContent =
        "Nội dung là bắt buộc và phải có ít nhất 50 ký tự.";
      isValid = false;
    }
    if (!formData.thumbnailUrl) {
      document.getElementById("error-thumbnailUrl").textContent =
        "URL ảnh thumbnail là bắt buộc.";
      isValid = false;
    }

    if (!isValid) return;

    const existingId = currentState.currentPostId;

    if (currentState.currentPage === "edit" && existingId) {
      const updatedPosts = currentState.posts.map((p) =>
        p.id === existingId ? { ...p, ...formData } : p
      );
      notify("Cập nhật thành công!", "success");
      save(updatedPosts);
      navigate("detail", existingId);
    } else {
      const newPost = {
        ...formData,
        id: crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      const newPosts = [newPost, ...currentState.posts];
      notify("Đăng bài thành công!", "success");
      save(newPosts);
      navigate("list");
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {}
      <header id="navbar-container" className="mb-6"></header>

      {/* Main app container */}
      <main id="app-container" className="container mx-auto p-4 md:p-8">
        <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow animate-fade-in">
          <h1 className="text-2xl font-semibold mb-4">Tạo / Chỉnh sửa bài viết</h1>

          <form
            onSubmit={(e) =>
              handleFormSubmit(e, state, onNavigate, onNotify, onSave)
            }
          >
            <div className="mb-3">
              <label className="block font-medium">Tiêu đề</label>
              <input name="title" className="w-full border p-2 rounded" />
              <div id="error-title" className="text-red-600 text-sm mt-1"></div>
            </div>

            <div className="mb-3">
              <label className="block font-medium">Tác giả</label>
              <input name="author" className="w-full border p-2 rounded" />
              <div id="error-author" className="text-red-600 text-sm mt-1"></div>
            </div>

            <div className="mb-3">
              <label className="block font-medium">Thumbnail URL</label>
              <input name="thumbnailUrl" className="w-full border p-2 rounded" />
              <div id="error-thumbnailUrl" className="text-red-600 text-sm mt-1"></div>
            </div>

            <div className="mb-3">
              <label className="block font-medium">Nội dung</label>
              <textarea name="content" rows="6" className="w-full border p-2 rounded"></textarea>
              <div id="error-content" className="text-red-600 text-sm mt-1"></div>
            </div>

            <div className="mb-4">
              <label className="block font-medium">Danh mục</label>
              <select name="category" className="w-full border p-2 rounded">
                <option value="news">Tin tức</option>
                <option value="tutorial">Hướng dẫn</option>
                <option value="opinion">Góc nhìn</option>
              </select>
            </div>

            <div className="flex gap-3">
              <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
                Lưu
              </button>
              <button
                type="button"
                className="px-4 py-2 bg-gray-300 rounded"
                onClick={() => {
                  const f = document.querySelector("#app-container form");
                  if (f) f.reset();
                }}
              >
                Đặt lại
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Notification and modal containers (kept for compatibility with existing scripts) */}
      <div id="notification-container" className="fixed top-20 right-5 z-50"></div>
      <div id="modal-container" className="fixed inset-0 z-50"></div>
    </div>
  );
}

export default App;