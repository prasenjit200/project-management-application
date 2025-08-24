import React, { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  EditOutlined,
  DeleteOutlined,
  TeamOutlined,
  PlusOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { Avatar, Card, Button, Modal, Input, message, Spin, Space } from "antd";
import axios from "axios";

const { Meta } = Card;

interface Group {
  id: string;
  name: string;
  description?: string;
}

const GroupCard: React.FC = () => {
    const navigate = useNavigate(); 
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [showCards, setShowCards] = useState<boolean>(false);

  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [createPassword, setCreatePassword] = useState("");

  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [joinPassword, setJoinPassword] = useState("");
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);

  const token = localStorage.getItem("authToken");

  // Fetch Groups
  const fetchGroups = async () => {
    
    try {
      const res = await axios.get("https://localhost:7169/api/group", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setGroups(res.data);
    } catch (err) {
      console.error(err);
      message.error("Failed to fetch groups");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGroups();
    const timer = setTimeout(() => setShowCards(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Create Group
  const handleCreateGroup = async () => {
    try {
      await axios.post(
        "https://localhost:7169/api/group",
        { name: groupName, password: createPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      message.success("Group created!");
      fetchGroups();
      setIsCreateModalOpen(false);
      setGroupName("");
      setCreatePassword("");
    } catch (err: any) {
      message.error(err.response?.data || "Failed to create group");
    }
  };

  // Delete Group
  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`https://localhost:7169/api/group/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      message.success("Group deleted!");
      fetchGroups();
    } catch (err: any) {
      message.error(err.response?.data || "Failed to delete group");
    }
  };

  // Open Join Modal
  const openJoinModal = (groupId: string) => {
    setSelectedGroupId(groupId);
    setJoinPassword("");
    setIsJoinModalOpen(true);
  };

  // Join Group
  const handleJoinGroup = async () => {
    if (!selectedGroupId) return;
    try {
      const response = await axios.post(
        `https://localhost:7169/api/group/join/${selectedGroupId}`,
        { password: joinPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      message.success("Joined group successfully!");
      setIsJoinModalOpen(false);
      if(response.status===200){
        navigate("/group")
      }
    } catch (err: any) {
      message.error(err.response?.data || "Failed to join group");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => setIsCreateModalOpen(true)}
      >
        Create Group
      </Button>

      {!showCards ? (
        <div style={{ marginTop: 20 }}>
          <Spin size="large" />
          <p>Loading groups...</p>
        </div>
      ) : (
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap", marginTop: 20 }}>
          {groups.map((group) => (
            <Card
              key={group.id}
              style={{ width: 300 }}
              actions={[
                <Button
                  type="link"
                  icon={<TeamOutlined />}
                  onClick={() => openJoinModal(group.id)}
                >
                  Join
                </Button>,
                <Button
                  type="link"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={() => handleDelete(group.id)}
                >
                  Delete
                </Button>,
                <EditOutlined key="edit" />,
              ]}
            >
              <Meta
                avatar={
                  <Avatar src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${group.id}`} />
                }
                title={group.name}
                description={group.description || "No description provided"}
              />
            </Card>
          ))}
        </div>
      )}

      {/* Create Group Modal */}
      <Modal
        title="Create Group"
        open={isCreateModalOpen}
        onOk={handleCreateGroup}
        onCancel={() => setIsCreateModalOpen(false)}
      >
        <Input
          placeholder="Group Name"
          value={groupName}
          onChange={(e) => setGroupName(e.target.value)}
          style={{ marginBottom: "10px" }}
        />
        <Input.Password
          placeholder="Password"
          value={createPassword}
          onChange={(e) => setCreatePassword(e.target.value)}
        />
      </Modal>

      {/* Join Group Modal */}
      <Modal
        title="Join Group"
        open={isJoinModalOpen}
        onOk={handleJoinGroup}
        onCancel={() => setIsJoinModalOpen(false)}
      >
        <Space direction="vertical" style={{ width: "100%" }}>
          <Input.Password
            placeholder="Enter group password"
            value={joinPassword}
            onChange={(e) => setJoinPassword(e.target.value)}
            iconRender={(visible) => (visible ? <EyeTwoTone /> : <EyeInvisibleOutlined />)}
          />
        </Space>
      </Modal>
    </div>
  );
};

export default GroupCard;
