import Button from '@mui/material/Button';
import "./Option.css"
export default function Option({icon,desctiption}){
    return(
        <>
        <Button  className='CircularEnd' variant="outlined">{icon}{desctiption}</Button>
        </>
    )
}