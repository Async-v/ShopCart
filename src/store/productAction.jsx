import axios from '../api/AxiosConfig'
import { loadProduct } from './productSlice'

export const asyncGetProducts = () => async(dispatch, getState) => {
    try {
        const res = await axios.get("/products")
        dispatch(loadProduct(res.data))
    } catch (error) {
        console.log(error)
    }
}