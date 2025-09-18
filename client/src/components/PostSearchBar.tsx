import React, { useState, useEffect } from "react";
import { Input, Button, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import axios from "axios"; 

interface Props {
  onAdd: () => void;
  onSearch: (searchResults: Post[]) => void; 
}

export interface Post {
  id: number;
  title: string;
  image: string;
  date: string;
  isOut: boolean;
}

function PostSearchBar({ onAdd, onSearch }: Props) {
  const [searchKeyword, setSearchKeyword] = useState("");

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const response = await axios.get(
          searchKeyword.trim()
            ? `http://localhost:3000/posts?title_like=${searchKeyword}`
            : "http://localhost:3000/posts"
        );
        onSearch(response.data); 
      } catch (error) {
        console.error("Lỗi khi tìm kiếm bài viết:", error);
        onSearch([]); 
      }
    };
    fetchSearchResults();
  }, [searchKeyword, onSearch]);

  return (
    <Space style={{ marginBottom: 20, width: "100%", justifyContent: "space-between" }}>
      <Input.Search
        placeholder="Nhập từ khóa tìm kiếm"
        value={searchKeyword}
        onChange={(e) => setSearchKeyword(e.target.value)}
        style={{ width: 300 }}
      />
      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
        Thêm mới bài viết
      </Button>
    </Space>
  );
}

export default PostSearchBar;