import React, { useState, useEffect } from "react";
import { Modal, Input, Button, Form, message } from "antd";
import PostSearchBar from "./components/PostSearchBar";
import PostTable, { type Post } from "./components/PostTable";
import MDEditor from "@uiw/react-md-editor";
import axios from "axios";
import "./App.css";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [value, setValue] = useState<string | undefined>("");
  const [title, setTitle] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isConfirmResetVisible, setIs_confirmResetVisible] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [editPostId, setEditPostId] = useState<number | null>(null);
  const [, setEditPost] = useState<Post | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("http://localhost:3000/posts");
        setPosts(response.data);
      } catch (error) {
        console.error("Lỗi khi lấy danh sách bài viết:", error);
      }
    };
    fetchPosts();
  }, []);

  const handleEdit = (id: number) => {
    const post = posts.find((p) => p.id === id);
    if (post) {
      setEditPostId(id);
      setEditPost(post);
      setTitle(post.title);
      setImageUrl(post.image);
      setValue(post.date);
      setIsModalOpen(true);
    }
  };

  const handleBlock = async (id: number) => {
    try {
      const postToUpdate = posts.find((post) => post.id === id);
      if (postToUpdate) {
        await axios.patch(`http://localhost:3000/posts/${id}`, {
          isOut: !postToUpdate.isOut,
        });
        const response = await axios.get("http://localhost:3000/posts");
        setPosts(response.data);
      }
    } catch (error) {
      console.error("Lỗi khi chặn bài viết:", error);
    }
  };

  const handleSearch = (searchResults: Post[]) => {
    setPosts(searchResults); 
  };

  const validateForm = () => {
    if (!title.trim()) {
      message.error("Tên bài viết không được để trống!");
      return false;
    }
    if (!imageUrl.trim()) {
      message.error("Hình ảnh (URL) không được để trống!");
      return false;
    }
    if (!value?.trim()) {
      message.error("Nội dung không được để trống!");
      return false;
    }
    if (posts.some((post) => post.title === title.trim() && post.id !== editPostId)) {
      message.error("Tên bài viết đã tồn tại!");
      return false;
    }
    return true;
  };

  const handlePublishOrUpdate = async () => {
    if (!validateForm()) return;

    try {
      if (editPostId) {
        await axios.patch(`http://localhost:3000/posts/${editPostId}`, {
          title: title.trim(),
          image: imageUrl.trim(),
          date: new Date().toLocaleDateString("vi-VN"),
          isOut: true,
        });
        message.success("Cập nhật bài viết thành công!");
      } else {
        await axios.post("http://localhost:3000/posts", {
          title: title.trim(),
          image: imageUrl.trim(),
          date: new Date().toLocaleDateString("vi-VN"),
          isOut: true,
        });
        message.success("Xuất bản bài viết thành công!");
      }
      const response = await axios.get("http://localhost:3000/posts");
      setPosts(response.data);
      setIsModalOpen(false);
      setEditPostId(null);
      setEditPost(null);
      setTitle("");
      setImageUrl("");
      setValue("");
    } catch (error) {
      console.error("Lỗi khi xuất bản/cập nhật bài viết:", error);
      message.error("Xuất bản/cập nhật bài viết thất bại!");
    }
  };

  const handleReset = () => {
    setIs_confirmResetVisible(true);
  };

  const confirmReset = () => {
    setTitle("");
    setImageUrl("");
    setValue("");
    setIs_confirmResetVisible(false);
    message.success("Đã làm mới form thành công!");
  };

  return (
    <div style={{ padding: 20 }}>
      <PostSearchBar onAdd={() => {
        setEditPostId(null);
        setEditPost(null);
        setTitle("");
        setImageUrl("");
        setValue("");
        setIsModalOpen(true);
      }} onSearch={handleSearch} />
      <PostTable posts={posts} onEdit={handleEdit} onBlock={handleBlock} />
      <Modal
        title={editPostId ? "Cập nhật bài viết" : "Thêm mới bài viết"}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setEditPostId(null);
          setEditPost(null);
        }}
        footer={null}
        width={800}
      >
        <Input
          placeholder="Tên bài viết"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ marginBottom: 10 }}
        />
        <Input
          placeholder="Hình ảnh (URL)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          style={{ marginBottom: 10 }}
        />
        <Form.Item label="Nội dung">
          <div className="container">
            <MDEditor value={value} onChange={setValue} />
          </div>
        </Form.Item>
        <div style={{ marginTop: 15, textAlign: "right" }}>
          <Button style={{ marginRight: 10 }} onClick={handleReset}>
            Làm mới
          </Button>
          <Button type="primary" onClick={handlePublishOrUpdate}>
            {editPostId ? "Cập nhật" : "Xuất bản"}
          </Button>
        </div>
      </Modal>
      <Modal
        title="Xác nhận"
        open={isConfirmResetVisible}
        onCancel={() => setIs_confirmResetVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setIs_confirmResetVisible(false)}>
            Hủy
          </Button>,
          <Button key="confirm" type="primary" onClick={confirmReset}>
            Xác nhận
          </Button>,
        ]}
      >
        <div>
          <span role="img" aria-label="Warning">
            ⚠️
          </span>{" "}
          Bạn có chắc chắn muốn xóa hết giá trị trong form?
        </div>
      </Modal>
    </div>
  );
}

export default App;