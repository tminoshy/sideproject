import React, { useEffect, useState } from "react";
import { Divider, List, ListItem, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * UserList - danh sách user ở cột trái, bấm vào -> xem chi tiết.
 * Mẫu gõ thuộc: useState -> useEffect(fetch) -> .map render + <Link>.
 */
function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchModel("/user/list").then((data) => setUsers(data));
  }, []);

  return (
    <List component="nav">
      {users.map((u) => (
        <React.Fragment key={u._id}>
          <ListItem button component={Link} to={`/users/${u._id}`}>
            <ListItemText primary={`${u.first_name} ${u.last_name}`} />
          </ListItem>
          <Divider />
        </React.Fragment>
      ))}
    </List>
  );
}

export default UserList;
