import * as React from 'react';
import { useDeleteItemMutation, useGetItemsQuery } from './itemApilice';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
import Rating from '@mui/material/Rating';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import IconButton from '@mui/material/IconButton';
import { useNavigate } from 'react-router-dom';
import Admin from '../auth/Admin';
import Modal from '@mui/material/Modal';
import { InputText } from 'primereact/inputtext';
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { useAddItemMutation, useUpdateItemMutation } from "./itemApilice";
import { useEffect, useState } from "react";
import { useAddBasketMutation } from '../basket/basketApiSlice';
import { Button } from 'primereact/button';
import DeleteIcon from '@mui/icons-material/Delete';
import { useParams } from 'react-router-dom';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

const ItemList = () => {
  const [AddToBasket] = useAddBasketMutation();
  const [UpdateItem] = useUpdateItemMutation();
  const [deleteItem] = useDeleteItemMutation();
  const [AddItem, { isSuccess }] = useAddItemMutation();
  const navigate = useNavigate();
  const { categoryName } = useParams();
  const [formData, setFormData] = useState({
    itemName: "",
    discription: "",
    stars: "",
    quentity: "",
    img: ""
  });

  const [currentItemId, setCurrentItemId] = useState(null); 
  const [open, setOpen] = React.useState(false);

  useEffect(() => {
    if (isSuccess) {
      console.log("addItem Successful");
      navigate("/Products");
    }
  }, [isSuccess, navigate,deleteItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (currentItemId) {
      await UpdateItem({ ...formData, _id: currentItemId }).unwrap();
    } else {
      await AddItem(formData).unwrap();
    }
    handleClose(); 
  };

  const handleOpen = (item = null) => {
    if (item) {
      setFormData({
        itemName: item.itemName,
        discription: item.discription,
        stars: item.stars,
        quentity: item.quentity,
        img: item.img
      });
      setCurrentItemId(item._id); 
    } else {
      setFormData({
        itemName: "",
        discription: "",
        stars: "",
        quentity: "",
        img: ""
      });
      setCurrentItemId(null); 
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentItemId(null); 
  };

  const addBasket = (item) => {
    AddToBasket(item);
    navigate("/basket");
  };

  const deleteItems = (item) => {
    console.log(item);
    deleteItem(item);
  };

  const [obj] = Admin();
  const { data: item1 = [], isLoading, isError, refetch } = useGetItemsQuery();
  
const filteredStore = item1.filter(s => s.kategory === categoryName);


  if (isLoading) return <h1>Loading...</h1>;
  if (isError) return <h2>{isError}</h2>;

  return (
    <div className="store-list">
      {!obj ? <Button onClick={() => navigate("/login")} style={{ backgroundColor: "red", margin: 4 }}>login</Button> : <h1>!{obj.name} שלום</h1>}
      <div className="store-list">
        {item1.map((s) => (
          <div key={s._id} className='store-card'>
            <Card sx={{ maxWidth: 350, height: 400 }}>
              <CardActionArea>
                <CardMedia
                  component="img"
                  height="200"
                  image={`/${s.img}.jpg`}
                  alt="item image"
                />
                <CardContent>
                  <Typography gutterBottom variant="h4" component="h3">
                    {s.itemName}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    {s.discription}
                  </Typography>
                  <Typography variant="h5" sx={{ color: 'text.secondary' }}>
                    {s.price}$
                    <Rating name="half-rating-read" defaultValue={s.stars} precision={0.5} readOnly sx={{ marginLeft: 3 }} />
                  </Typography>
                </CardContent>
                <IconButton color="primary" aria-label="add to shopping cart" onClick={() => { addBasket({ product: s._id, quantity: 1 }) }}>
                  <AddShoppingCartIcon />
                </IconButton>
                {obj?.roles === "Admin" && (
                  <>
                    <IconButton aria-label="delete" color="primary" onClick={() => { deleteItems(s._id) }}>
                      <DeleteIcon />
                    </IconButton>
                    <Button onClick={() => handleOpen(s)}>עדכון מוצר</Button>
                  </>
                )}
              </CardActionArea>
            </Card>
          </div>
        ))}
      </div>
      {obj?.roles === "Admin" && <Button onClick={() => handleOpen()}>הוספת מוצר</Button>}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <form onSubmit={handleSubmit}>
          <div className="flex flex-column md:flex-row">
            <div className="w-full md:w-5 flex flex-column align-items-center justify-content-center gap-3 py-5">
              <InputText type="text" name="itemName" className="p-inputtext-lg" placeholder="itemName" value={formData.itemName} onChange={handleChange} required />
              <InputText type="text" name="discription" className="p-inputtext-lg" placeholder="discription" value={formData.discription} onChange={handleChange} required />
              <InputText type="number" min={1} max={5} name="stars" className="p-inputtext-lg" placeholder="stars" value={formData.stars} onChange={handleChange} />
              <InputText type="number" name="quentity" className="p-inputtext-lg" placeholder="quentity" value={formData.quentity} onChange={handleChange} required />
              <InputText type="text" name="img" className="p-inputtext-lg" placeholder="img" value={formData.img} onChange={handleChange} required />
              <InputText type="text" name="kategory" className="p-inputtext-lg" placeholder="kategory" value={formData.kategory} onChange={handleChange} />
              <Button type="submit" label="Submit"/>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ItemList;