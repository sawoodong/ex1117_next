"use client"
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Badge from '@mui/material/Badge';
import { Button, Pagination } from '@mui/material';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function BbsList({ rows, totalPage, cPage }){  
    {/* rows -> 서버에서 받은 리스트 */}

    const router = useRouter()

    function goWrite(){
        router.push("/bbs/write") // 글쓰기 화면으로 이동
    }

    return(
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell align='center'>번호</TableCell>
                        <TableCell align="center">제목</TableCell>
                        <TableCell align="center">글쓴이</TableCell>
                        <TableCell align="center">등록일</TableCell>
                        <TableCell align="center">조회수</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                {rows.map((row, i) => (
                    <TableRow key={i}
                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                    >
                        <TableCell align="center" component="th" scope="row">
                            {row.id}
                        </TableCell>
                        <TableCell align="center">
                            <Link href={`/bbs/detail/${row.id}`}>
                            <Badge
                                color="secondary"
                                badgeContent={row.comment_count}>
                                {row.title}
                            </Badge>
                            </Link>
                            
                        </TableCell>
                        <TableCell align="center">{row.author_id}</TableCell>
                        <TableCell align="center">{row.create_at.slice(0,10)}</TableCell>
                        <TableCell align="center">0</TableCell>
                    </TableRow>
                ))}


                {/* 다음은 페이징 기법을 위한 행이 하나 추가되어야 한다. */}
                    <TableRow>
                        <TableCell align='left' colSpan={4}>
                            <Pagination count={totalPage} 
                            onChange={cPage} color="primary" />
                            {/* cPage에 들어온 값이 changePage라는 함수이므로 
                                클릭할 때마다 changePage 함수가 수행된다. 
                                이때 클릭한 번호가 두번째 인자로 들어간다. */}
                        </TableCell>
                        <TableCell align='right'>
                            <Button variant='contained' onClick={goWrite}>글쓰기</Button>
                        </TableCell>
                    </TableRow>

                </TableBody>
            </Table>
        </TableContainer>
    )

}