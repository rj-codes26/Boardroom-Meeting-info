import { Grid, Button } from '@mui/material';
import React from 'react';
import { Link } from "react-router-dom";

const ButtonData = () => {
    return (
        <Grid container spacing={3} style={{
            marginBottom: "40px",
            height: "88px",
            boxSizing: "border-box",
        }}>
            <Grid item xs={12} lg={8}>
                <Button
                    style={{
                        backgroundColor: "#0c54a0",
                        width: "280px",
                        height: "47px",
                        fontSize: "20px",
                        borderRadius: "10px",
                        marginLeft: "450px"
                    }}
                    variant="contained"
                    size="medium"
                    textAlign="center"
                    component={Link}
                    to="/auth/login"
                >
                    Login to Book
                </Button>
            </Grid>
        </Grid>
    );
};

export default ButtonData;
