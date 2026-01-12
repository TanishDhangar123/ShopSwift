import React, { useEffect, useState } from "react";
import styled from "styled-components";
import ProductCard from "../components/cards/ProductCard";
import { getWishlist } from "../api";
import { CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/snackbarSlice";

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
  background: ${({ theme }) => theme.bg};
`;
const Section = styled.div`
  max-width: 1400px;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  display: flex;
  justify-content: ${({ center }) => (center ? "center" : "space-between")};
  align-items: center;
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
  @media (max-width: 750px) {
    gap: 14px;
  }
`;

const Wishlist = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const fetchWishlist = async () => {
    const token = localStorage.getItem("krist-app-token");
    if (!token) {
      dispatch(
        openSnackbar({
          message: "Please login to view your wishlist",
          severity: "info",
        })
      );
      navigate("/");
      return;
    }
    setLoading(true);
    try {
      const res = await getWishlist(token);
      setProducts(res.data || []);
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.message,
          severity: "error",
        })
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <Container>
      <Section>
        <Title>Your wishlist</Title>
        <CardWrapper>
          {loading ? (
            <CircularProgress />
          ) : products.length === 0 ? (
            <>No Products</>
          ) : (
            <CardWrapper>
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </CardWrapper>
          )}
        </CardWrapper>
      </Section>
    </Container>
  );
};

export default Wishlist;