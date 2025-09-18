import React, { useState } from "react";
import { Table, Tag, Space, Button, Image, Modal, Typography } from "antd";

export interface Post {
  id: number;
  title: string;
  image: string;
  date: string;
  isOut: boolean;
}

interface Props {
  posts: Post[]; 
  onEdit: (id: number) => void;
  onBlock: (id: number) => void;
}

function PostTable({ posts, onEdit, onBlock }: Props) {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  const columns = [
    {
      title: "STT",
      dataIndex: "id",
      key: "id",
      render: (id: number, record: Post, index: number) => index + 1,
    },
    {
      title: "Tiêu đề",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Hình ảnh",
      dataIndex: "image",
      key: "image",
      render: (img: string) => <Image src={img} width={40} />,
    },
    {
      title: "Ngày viết",
      dataIndex: "date",
      key: "date",
    },
    {
      title: "Trạng thái",
      dataIndex: "isOut",
      key: "isOut",
      render: (isOut: boolean) => (
        <Tag color={isOut ? "green" : "red"}>{isOut ? "Đã xuất bản" : "Chưa xuất bản"}</Tag>
      ),
    },
    {
      title: "Chức năng",
      key: "action",
      render: (text: unknown, record: Post) => (
        <Space>
          <Button
            type="default"
            onClick={() => {
              setSelectedPostId(record.id);
              setIsModalVisible(true);
            }}
          >
            Chặn
          </Button>
          <Button type="primary" onClick={() => onEdit(record.id)}>
            Sửa
          </Button>
          <Button danger>Xóa</Button>
        </Space>
      ),
    },
  ];

  return (
    <>
      {posts.length === 0 ? (
        <Typography.Text style={{ fontSize: 16, color: "#888" }}>
          Không có kết quả tìm kiếm
        </Typography.Text>
      ) : (
        <Table columns={columns} dataSource={posts} pagination={false} rowKey="id" />
      )}
      <Modal
        title="Xác nhận"
        open={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        footer={[
          <Button key="cancel" onClick={() => setIsModalVisible(false)}>
            Hủy
          </Button>,
          <Button
            key="confirm"
            type="primary"
            onClick={() => {
              if (selectedPostId) onBlock(selectedPostId);
              setIsModalVisible(false);
            }}
          >
            Xác nhận
          </Button>,
        ]}
      >
        <div>
          <span role="img" aria-label="Warning">
            ⚠️
          </span>{" "}
          Bạn có chắc chắn muốn ngừng xuất bản bài viết này?
        </div>
      </Modal>
    </>
  );
}

export default PostTable;