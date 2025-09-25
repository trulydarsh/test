import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CardActions,
  Grid,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
     const navigate=useNavigate()
      var[view,setView]=useState([])
        axios.get("http://localhost:3001/get")
        .then((res)=>{
            console.log(res.data)
            setView(res.data)
        })
        const delValue=(id)=>{
            axios.delete("http://localhost:3001/delete/"+ id)
            .then((res)=>{
                alert(res.data)
                window.location.reload()
            })
        }

  return (
    <div style={{ padding: "2rem" }}>
      <Grid container spacing={3}>
        {view.map((post) => (
          <Grid item xs={12} sm={6} md={4} key={post.id}>
            <Card sx={{ maxWidth: 345 }}>
              <CardMedia
                component="img"
                height="180"
                image={post.img_url}
                alt={post.title}
              />
              <CardContent>
                <Typography variant="caption" color="textSecondary">
                  {post.content}
                </Typography>
                <Typography variant="h6" component="div">
                  {post.title}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" variant="contained" onClick={()=>{delValue(post._id)}} color="error">
                  DELETE
                </Button>
                <Button size="small" variant="contained" onClick={() => navigate(`/update/${post._id}`)} sx={{ bgcolor: '#8e24aa' }}>
                  UPDATE
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Home;
