"use client"
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { Button, Pagination } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import axios from 'axios';
import styles from "../../page.module.css";
import { Divider } from "@mui/material";

export default function Write(){
    
    const router = useRouter() // 다른 페이지로 이동할 때 사용

    const [vo, setVo] = useState({ // {}: 하나의 객체
        title: "",
        content: "",
        author: "3"
    })

    function changeVO(e){ // 무언가 하나 입력할 때마다 수행
        let value = e.target.value; // 이벤트를 발생시킨 요소의 값(value)
        let name = e.target.name; // e: 이벤트, target: 이벤트를 발생시킨 객체(input)
        // alert(name + "/" + value)

        // 목적은 useState의 vo객체를 변경하는 것이다.
        // 그런데 vo객체는 복사해서 bbs에 저장
        let bbs = {...vo} // vo객체 복사해서 bbs에 저장
        bbs[name] = value
        // console.log('bbs.title: '+ bbs.title)
        // console.log('bbs.content: '+ bbs.content)

        setVo(bbs) // useState에 저장!!
    }

    // 서버로 데이터를 보내는 함수
    function sendData(){
        axios.post("/api/post/create", {
            title: vo.title,
            content: vo.content,
            author: vo.author
        }).then(function(res){
            console.log(res.data)
            if(res.data.cmd == "1")
                alert(res.data.msg)
                router.push("/bbs") // 목록 화면으로 이동
        })
    }

    return(
        <div className={styles.page}>
            <main className={styles.main}>
                <h2>게시판</h2>
                <Divider/> {/* 구분선 */}
                
                <TableContainer component={Paper}>
                    <Table sx={{ minWidth: 650 }} aria-label="simple table">
                        
                        <TableBody>
                            <TableRow>
                                <TableCell component="th" scope="row">
                                    제목
                                </TableCell>
                                <TableCell align="left">
                                    <input type='text' name='title' onChange={changeVO}/>
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell component="th" scope="row">
                                    글쓴이
                                </TableCell>
                                <TableCell align="left">
                                    <input type='text' name='title'/>
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell component="th" scope="row">
                                    내용
                                </TableCell>
                                <TableCell align="left">
                                    <textarea name='content' rows={7} cols={50} onChange={changeVO}></textarea>
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell colSpan={2}>
                                    <Button variant='contained'
                                    color='primary' onClick={sendData}>저장</Button>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </main>
        </div>
    )
}