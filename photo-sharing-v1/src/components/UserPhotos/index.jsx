import React, { useEffect, useState } from "react";
import { Typography, Card, CardMedia, CardContent, Divider } from "@mui/material";
import { useParams, Link } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

const BASE = "http://localhost:8080";

/**
 * UserPhotos - ảnh của 1 user + comment dưới mỗi ảnh.
 * Lồng 2 vòng .map: ảnh -> các comment của ảnh.
 */
function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetchModel(`/photosOfUser/${userId}`).then((data) => setPhotos(data));
  }, [userId]);

  return (
    <div>
      {photos.map((photo) => (
        <Card key={photo._id} sx={{ mb: 3 }}>
          <CardMedia
            component="img"
            image={`${BASE}/images/${photo.file_name}`}
            alt={photo.file_name}
          />
          <CardContent>
            <Typography variant="caption">{photo.date_time}</Typography>
            <Divider sx={{ my: 1 }} />
            {photo.comments &&
              photo.comments.map((c) => (
                <Typography key={c._id} variant="body2">
                  <Link to={`/users/${c.user_id._id}`}>
                    {c.user_id.first_name} {c.user_id.last_name}
                  </Link>
                  : {c.comment}
                </Typography>
              ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default UserPhotos;
