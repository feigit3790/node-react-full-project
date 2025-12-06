import * as React from 'react';
import { useEffect } from 'react';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Rating from '@mui/material/Rating';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import { useGetBasketQuery } from "./basketApiSlice"
import { useDeleteProductFromBasketMutation } from './basketApiSlice'
import Container from '@mui/material/Container';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import Paper from '@mui/material/Paper';
import { createSvgIcon } from '@mui/material/utils';
import { useAddBasketMutation } from '../basket/basketApiSlice';
import SendIcon from '@mui/icons-material/Send';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

const BasketList = () => {

  const [deleteProductFromBasket] = useDeleteProductFromBasketMutation()
  const [AddToBasket] = useAddBasketMutation()
  const [open, setOpen] = React.useState(false);

  const {
    data: basket = [],
    isLoading,
    isError
  } = useGetBasketQuery()

  useEffect(() => {
    console.log(basket)
  }, [basket])

  
  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event) => {
    alert("ההזמנה בוצעה בהצלחה!!תודה ושלום!!")
    handleClose();
  };

  const deleteProductFromBaskett = (_id) => {
    deleteProductFromBasket(_id)
  }
  const addBasket = (item) => {
    AddToBasket(item)
  }
  const PlusIcon = createSvgIcon(
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>,
    'Plus',
  );


  if (isLoading) return <h1>Loading...</h1>
  if (isError) return <h2>{isError}</h2>

  return (
    <Container maxWidth="sm">
      <div className="bag-list">
        <h2>bag List - {basket.length}</h2>
        {console.log("basket from return", basket)}
        {basket?.map(s => {
          return (
            <div key={s._id} className='store=card' style={{ margin: 23 }}>
              <Paper elevation={3} >
                <div className="asd">
                  <div>
                    <CardMedia
                      component="img"
                      height="140"
                      image={`/${s.product?.img}.jpg`}
                      style={{ borderRadius: 6 }}
                    />
                  </div>
                  <div className="jkl" style={{ marginLeft: 81, marginTop: 15 }}>
                    <Typography gutterBottom variant="p" component="h2">
                      {s.product?.itemName}
                    </Typography>
                    <Rating name="half-rating-read" defaultValue={s.product?.stars} precision={0.5} readOnly />
                    <Typography gutterBottom variant="p" component="h3">
                      <LocalOfferOutlinedIcon color="primary" />
                      {s.product?.kategory}
                    </Typography>
                  </div>
                  <div style={{ marginLeft: 96, marginTop: 30 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {s?.quantity}:כמות
                    </Typography>
                    <IconButton aria-label="delete" color="primary" onClick={() => deleteProductFromBaskett(s.product._id)}>
                      <DeleteIcon />
                    </IconButton>
                    <IconButton>
                      <PlusIcon color="primary" onClick={()=>{ addBasket({ product: s.product._id, quantity: 1 }) }}/>
                    </IconButton>
                  </div>
                </div>
              </Paper>
            </div>

          )
        })}

<React.Fragment>
         <Button variant="contained" endIcon={<SendIcon />} onClick={handleClickOpen}>
        לתשלום
      </Button>
      
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Subscribe</DialogTitle>
        <DialogContent sx={{ paddingBottom: 0 }}>
          <DialogContentText>
            אנו שמחים שבחרת לקנות אצלינו!!
            ומאחלים לך הנאה מהמוצרים.
            אנא הקלד מס' כרטיס אשראי
          </DialogContentText>
          <form onSubmit={handleSubmit}>
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="Credit card number"
              label="Credit card number"
              type="String"
              fullWidth
              variant="standard"
            />
            <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="validity"
              label="validity"
              type="month"
              fullWidth
              variant="standard"
            />
             <TextField
              autoFocus
              required
              margin="dense"
              id="name"
              name="identty"
              label="identty"
              type="String"
              fullWidth
              variant="standard"
            />
            <DialogActions>
              <Button onClick={handleClose}>ביטול</Button>
              <Button type="submit">אישור וסיום קניה</Button>
            </DialogActions>
          </form>
        </DialogContent>
      </Dialog>
    </React.Fragment>
      </div> </Container>
  )
}

export default BasketList

