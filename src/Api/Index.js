import React, { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import clother from '../assets/colth.png';
import Navber from "../Component/Navber";
import useProducts from "./useProducts";
import '../Styles/home.css';
import '../Styles/Login.css'
import ShopImage from '../assets/ShopImage.png'
import '../Styles/Sigin.css'
import { ShopContext, ShopProvider } from '../Context/ShopContext';
import '../Styles/Cart.css';
import '../Styles/Favourites.css';
import '../Styles/Navber.css'
import '../Styles/prodect.css';
import '../Styles/Profile.css'


export {
    clother,
    React,
    useEffect,
    useState,
    useContext,
    useNavigate,
    Navber,
    useProducts,
    ShopImage,
    ShopContext,
    ShopProvider
};