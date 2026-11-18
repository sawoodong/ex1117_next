"use client"
import { Divider } from "@mui/material";
import styles from "../page.module.css";
import { useEffect, useState } from "react";
import axios from "axios";
import BbsList from "../components/BbsList";

export default function Page(){

    // 백엔드 서버에서 전달되는 목록을 저장할 곳
    const [list,setList] = useState([])
    const [cPage,setCpage] = useState(1)
    const [totalPage,setTotalPage] = useState(0)

    // 호출한 백엔드 서버의 경로
    let api_url = "/api/post/total"
    
    // 비동기식 통신으로 서버를 호출하는 함수
    function callAPI(){
        axios.get(api_url,{
            params: {cPage:cPage}
        }).then(function(res){
            console.log(res.data)
            setList(res.data)
            // setTotalPage(res.data.total_page)
        })
    }
    
    // cPage라는 변수의 값이 변경될 때마다 서버를 호출한다.
    useEffect(function(){
        callAPI()
    },[cPage])


    // 각 페이지 번호를 클릭했을 때 호출하는 함수
    function changePage(e, pnum){
        console.log(pnum)
        setCpage(pnum)
    }


    return(
        <div className={styles.page}>
            <main className={styles.main}>
                <h2>게시판</h2>
                <Divider/> {/* 구분선 */}
                <BbsList rows={list} totalPage={totalPage} cPage={changePage}/>
                {/* cPage라는 이름으로 changePage함수를 전달
                    이렇게 되면 BbsList에서 changePage라는 함수를 호출 가능 */}
            </main>
        </div>
    )
}