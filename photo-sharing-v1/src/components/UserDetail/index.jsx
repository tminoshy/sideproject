import React, { useEffect, useState } from "react";
import { Typography, Button } from "@mui/material";
import { useParams, Link } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * UserDetail - thông tin 1 user. Lấy userId từ URL (useParams).
 * Khi đổi userId phải fetch lại -> để [userId] trong useEffect.
 */
function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchModel(`/user/${userId}`).then((data) => setUser(data));
  }, [userId]);

  if (!user) return <Typography>Đang tải...</Typography>;

  return (
    <div>
      <Typography variant="h5">
        {user.first_name} {user.last_name}
      </Typography>
      <Typography>Địa điểm: {user.location}</Typography>
      <Typography>Nghề nghiệp: {user.occupation}</Typography>
      <Typography>Mô tả: {user.description}</Typography>
      <Button component={Link} to={`/photos/${user._id}`} variant="contained" sx={{ mt: 2 }}>
        Xem ảnh
      </Button>
    </div>
  );
}

export default UserDetail;
