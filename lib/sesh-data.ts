export type Sesh = {
  sesh: number;
  music: number;
  substances: number;
  cat3: number;
  hangover: number | null; // null = old 4-category era (no Hangover)
  cat5: number;
  total: number;
  maxScore: number;
  instagram: string;
};

export const SESH_DATA: Sesh[] = [
  { sesh: 1, music: 3, substances: 0, cat3: 1, hangover: 1, cat5: 1, total: 6, maxScore: 25, instagram: "https://www.instagram.com/reel/Dbjbp3ftTOY/" },
  { sesh: 2, music: 2, substances: 2, cat3: 3, hangover: 2, cat5: 0, total: 9, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DblkD45tSob/" },
  { sesh: 3, music: 3, substances: 5, cat3: 2, hangover: 4, cat5: 3, total: 17, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DboJEh5Nu7W/" },
  { sesh: 4, music: 2, substances: 2, cat3: 4, hangover: 1, cat5: 3, total: 12, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DbquVN1trzw/" },
  { sesh: 5, music: 5, substances: 0, cat3: 3, hangover: 1, cat5: 4, total: 13, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DbspGc1N6Md/" },
  { sesh: 6, music: 1, substances: 2, cat3: 3, hangover: 4, cat5: 2, total: 12, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Dbvuzk8N5ZT/" },
  { sesh: 7, music: 2, substances: 1, cat3: 4, hangover: 1, cat5: 0, total: 8, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DbyMuHatdZu/" },
  { sesh: 8, music: 4, substances: 4, cat3: 3, hangover: 3, cat5: 3, total: 17, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Db0zm74N_g4/" },
  { sesh: 9, music: 2, substances: 0, cat3: 5, hangover: 0, cat5: 3, total: 10, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Db3YTCet6ub/" },
  { sesh: 10, music: 3, substances: 1, cat3: 2, hangover: 1, cat5: 5, total: 12, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Db56HLztQrY/" },
  { sesh: 11, music: 2, substances: 0, cat3: 1, hangover: 0, cat5: 3, total: 6, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Db8fIeGN4ZF/" },
  { sesh: 12, music: 3, substances: 2, cat3: 1, hangover: 0, cat5: 2, total: 8, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Db_HC_ZtDeQ/" },
  { sesh: 13, music: 2, substances: 2, cat3: 3, hangover: 4, cat5: 4, total: 15, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DcBwpPVt_GD/" },
  { sesh: 14, music: 3, substances: 1, cat3: 3, hangover: null, cat5: 4, total: 11, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcEGMtLt4-q/" },
  { sesh: 15, music: 3, substances: 4, cat3: 2, hangover: null, cat5: 5, total: 14, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcGzJ8At56y/" },
  { sesh: 16, music: 2, substances: 4, cat3: 3, hangover: null, cat5: 1, total: 10, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcJk3-oNF_V/" },
  { sesh: 17, music: 0, substances: 3, cat3: 2, hangover: null, cat5: 5, total: 10, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcMP1wftFjK/" },
  { sesh: 18, music: 4, substances: 4, cat3: 4, hangover: null, cat5: 2, total: 14, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcO0rFatAr4/" },
  { sesh: 19, music: 3, substances: 3, cat3: 0, hangover: null, cat5: 0, total: 6, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcRVU9EtRj2/" },
  { sesh: 20, music: 4, substances: 2, cat3: 3, hangover: null, cat5: 3, total: 12, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcUAC2kNhM_/" },
  { sesh: 21, music: 1, substances: 5, cat3: 0, hangover: null, cat5: 3, total: 9, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcWZQR7N-cB/" },
  { sesh: 22, music: 1, substances: 3, cat3: 1, hangover: null, cat5: 2, total: 7, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcY4E8jNZGn/" },
  { sesh: 23, music: 3, substances: 3, cat3: 1, hangover: null, cat5: 5, total: 12, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcbfYkzt817/" },
  { sesh: 24, music: 0, substances: 2, cat3: 2, hangover: null, cat5: 3, total: 7, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DceBdG4MhH0/" },
  { sesh: 25, music: 2, substances: 4, cat3: 1, hangover: null, cat5: 2, total: 9, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcgwUSBtv3E/" },
  { sesh: 26, music: 2, substances: 4, cat3: 2, hangover: null, cat5: 4, total: 12, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcjMCOQtho0/" },
  { sesh: 27, music: 5, substances: 3, cat3: 3, hangover: null, cat5: 4, total: 15, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DclwQ4SNY5M/" },
  { sesh: 28, music: 3, substances: 5, cat3: 4, hangover: null, cat5: 3, total: 15, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcoX6TetjSb/" },
  { sesh: 29, music: 0, substances: 2, cat3: 2, hangover: null, cat5: 4, total: 8, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcrJ810NokB/" },
  { sesh: 30, music: 1, substances: 4, cat3: 0, hangover: null, cat5: 1, total: 6, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/Dcthr-atINg/" },
  { sesh: 31, music: 4, substances: 4, cat3: 0, hangover: null, cat5: 2, total: 10, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DcwHmfPtPjr/" },
  { sesh: 32, music: 4, substances: 2, cat3: 4, hangover: null, cat5: 5, total: 15, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/Dcy4P76thtq/" },
  { sesh: 33, music: 2, substances: 3, cat3: 2, hangover: null, cat5: 4, total: 11, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/Dc1Jt_BtyJf/" },
  { sesh: 34, music: 5, substances: 5, cat3: 4, hangover: null, cat5: 5, total: 19, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/Dc3w5NxtLKy/" },
  { sesh: 35, music: 3, substances: 0, cat3: 0, hangover: null, cat5: 1, total: 4, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/Dc6TOsctnU1/" },
  { sesh: 36, music: 4, substances: 2, cat3: 1, hangover: null, cat5: 3, total: 10, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/Dc82lSgNdJO/" },
  { sesh: 37, music: 5, substances: 0, cat3: 2, hangover: null, cat5: 1, total: 8, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/Dc_mE9xt1WR/" },
  { sesh: 38, music: 0, substances: 4, cat3: 2, hangover: null, cat5: 0, total: 6, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DdCGVy9tvz0/" },
  { sesh: 39, music: 3, substances: 0, cat3: 2, hangover: null, cat5: 0, total: 5, maxScore: 20, instagram: "https://www.instagram.com/soberlifetom/reel/DdEpadmNYJz/" },
  { sesh: 40, music: 3, substances: 3, cat3: 3, hangover: 1, cat5: 4, total: 14, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdHT00mtFhH/" },
  { sesh: 41, music: 4, substances: 3, cat3: 3, hangover: 0, cat5: 5, total: 15, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdJ2-hsNwh9/" },
  { sesh: 42, music: 1, substances: 4, cat3: 5, hangover: 3, cat5: 4, total: 17, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdMf0z7t-W7/" },
  { sesh: 43, music: 3, substances: 2, cat3: 2, hangover: 4, cat5: 4, total: 15, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdPADFpNs-b/" },
  { sesh: 44, music: 1, substances: 0, cat3: 3, hangover: 0, cat5: 0, total: 4, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdRlxg_NqVX/" },
  { sesh: 45, music: 3, substances: 2, cat3: 4, hangover: 2, cat5: 5, total: 16, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdUGKh5tvet/" },
  { sesh: 46, music: 2, substances: 4, cat3: 2, hangover: 4, cat5: 3, total: 15, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdWrDiYt1Cz/" },
  { sesh: 47, music: 4, substances: 4, cat3: 1, hangover: 2, cat5: 3, total: 14, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdZRIpCt1SK/" },
  { sesh: 48, music: 0, substances: 3, cat3: 5, hangover: 2, cat5: 5, total: 15, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Ddb9EkANdMG/" },
  { sesh: 49, music: 5, substances: 4, cat3: 0, hangover: 1, cat5: 2, total: 12, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdeaqeqtvBN/" },
  { sesh: 50, music: 5, substances: 2, cat3: 3, hangover: 4, cat5: 5, total: 19, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Ddg6R9YN0yj/" },
  { sesh: 51, music: 5, substances: 2, cat3: 2, hangover: 3, cat5: 5, total: 17, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DdjmQ9UNcPs/" },
  { sesh: 52, music: 5, substances: 4, cat3: 0, hangover: 2, cat5: 4, total: 15, maxScore: 25, instagram: "https://www.instagram.com/reel/DdmJvq5N_ld/" },
  { sesh: 53, music: 4, substances: 2, cat3: 2, hangover: 3, cat5: 4, total: 15, maxScore: 25, instagram: "https://www.instagram.com/reel/DdopPcAtBkL/" },
  { sesh: 54, music: 5, substances: 1, cat3: 0, hangover: 0, cat5: 5, total: 11, maxScore: 25, instagram: "https://www.instagram.com/reel/DdrWGT-tft2/" },
  { sesh: 55, music: 1, substances: 4, cat3: 5, hangover: 5, cat5: 0, total: 15, maxScore: 25, instagram: "https://www.instagram.com/reel/Ddt9GrptW5J/" },
  { sesh: 56, music: 3, substances: 2, cat3: 0, hangover: 1, cat5: 4, total: 10, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Ddwh-EstwrI/" },
  { sesh: 57, music: 3, substances: 2, cat3: 5, hangover: 2, cat5: 2, total: 14, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Ddy6qYVtVo-/" },
  { sesh: 58, music: 3, substances: 2, cat3: 5, hangover: 4, cat5: 2, total: 16, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Dd1rbVMImdt/" },
  { sesh: 59, music: 0, substances: 2, cat3: 4, hangover: 5, cat5: 2, total: 13, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Dd4QGfXt6p-/" },
  { sesh: 60, music: 5, substances: 3, cat3: 1, hangover: 2, cat5: 3, total: 14, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Dd61FHIN56d/" },
  { sesh: 61, music: 4, substances: 5, cat3: 3, hangover: 0, cat5: 5, total: 17, maxScore: 25, instagram: "https://www.instagram.com/reel/Dd9ey2YN47K/" },
  { sesh: 62, music: 0, substances: 2, cat3: 4, hangover: 5, cat5: -2, total: 9, maxScore: 25, instagram: "https://www.instagram.com/reel/Dd__xs6tcdb/" },
  { sesh: 63, music: 2, substances: 0, cat3: 4, hangover: 0, cat5: 5, total: 11, maxScore: 25, instagram: "https://www.instagram.com/reel/DeCkpOwNxBM/" },
  { sesh: 64, music: 2, substances: 1, cat3: 4, hangover: 2, cat5: 4, total: 13, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DeFLTvQtTgv/" },
  { sesh: 65, music: 0, substances: 4, cat3: -1, hangover: 5, cat5: 5, total: 13, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DeHv4a2t0Qq/" },
  { sesh: 66, music: 2, substances: 1, cat3: 4, hangover: 4, cat5: 3, total: 14, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DeKRkPztmqQ/" },
  { sesh: 67, music: 1, substances: 3, cat3: 2, hangover: 5, cat5: 4, total: 15, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DeM3WCnNn1M/" },
  { sesh: 68, music: 4, substances: 4, cat3: 5, hangover: 0, cat5: -1, total: 12, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DePcKA8twmI/" },
  { sesh: 69, music: 0, substances: 2, cat3: 4, hangover: 3, cat5: 4, total: 13, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DeSBf53NKsA/" },
  { sesh: 70, music: -1, substances: 5, cat3: 2, hangover: 3, cat5: 4, total: 13, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DeUnM3_tvuS/" },
  { sesh: 71, music: 5, substances: 5, cat3: 4, hangover: 2, cat5: 4, total: 20, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DeXLfmCNSE6/" },
  { sesh: 72, music: 4, substances: 2, cat3: 5, hangover: 5, cat5: 4, total: 20, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DeZuoI9tZ9f/" },
  { sesh: 73, music: 5, substances: 5, cat3: 5, hangover: 5, cat5: 3, total: 23, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DecTvUaNqv9/" },
  { sesh: 74, music: 2, substances: 4, cat3: 2, hangover: 3, cat5: 5, total: 16, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/Dee69erNfNt/" },
  { sesh: 75, music: -5, substances: 2, cat3: -3, hangover: -5, cat5: 3, total: -8, maxScore: 25, instagram: "https://www.instagram.com/soberlifetom/reel/DehgR3WtJyt/" },
  { sesh: 76, music: 8, substances: 7, cat3: 9, hangover: 8, cat5: 7, total: 39, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DekDLJStHlc/" },
  { sesh: 77, music: 9, substances: 6, cat3: 8, hangover: 8, cat5: 2, total: 33, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Demez9FIG_s/" },
  { sesh: 78, music: 7, substances: 5, cat3: 8, hangover: 7, cat5: 6, total: 33, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DepPRxatemN/" },
  { sesh: 79, music: 10, substances: 8, cat3: 9, hangover: 10, cat5: 2, total: 39, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Deryp3FN_bk/" },
  { sesh: 80, music: 7, substances: 7, cat3: 7, hangover: 7, cat5: 0, total: 28, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DeuYca_N5Rs/" },
  { sesh: 81, music: 8, substances: 10, cat3: 6, hangover: 8, cat5: 5, total: 37, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Dew5cJeNhN8/" },
  { sesh: 82, music: 5, substances: 5, cat3: 7, hangover: 10, cat5: 8, total: 35, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Dezd0sltdij/" },
  { sesh: 83, music: 0, substances: 5, cat3: 5, hangover: 4, cat5: 10, total: 24, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/De2C1_PtPMD/" },
  { sesh: 84, music: 0, substances: 3, cat3: 8, hangover: 3, cat5: 2, total: 16, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/De4qyCUtt5f/" },
  { sesh: 85, music: -10, substances: 8, cat3: -10, hangover: -10, cat5: 7, total: -15, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/De7PK0YtCPD/" },
  { sesh: 86, music: 7, substances: 8, cat3: 8, hangover: 6, cat5: 5, total: 34, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/De9-DHRtDb1/" },
  { sesh: 87, music: 9, substances: 5, cat3: 3, hangover: 0, cat5: 8, total: 25, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfAbcuvtXfp/" },
  { sesh: 88, music: 5, substances: 7, cat3: 10, hangover: 8, cat5: 7, total: 37, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfDGECytDXH/" },
  { sesh: 89, music: 3, substances: 5, cat3: 10, hangover: 7, cat5: 8, total: 33, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfFmvIkNQUq/" },
  { sesh: 90, music: 10, substances: 9, cat3: 8, hangover: 3, cat5: 10, total: 40, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfINOYpNERk/" },
  { sesh: 91, music: 5, substances: 7, cat3: 8, hangover: 5, cat5: 10, total: 35, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfKurj5NmV2/" },
  { sesh: 92, music: 5, substances: 10, cat3: 3, hangover: 0, cat5: 10, total: 28, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfNVDirt0Uc/" },
  { sesh: 93, music: 4, substances: 3, cat3: 3, hangover: 2, cat5: 5, total: 17, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfP8TcktdYf/" },
  { sesh: 94, music: 10, substances: 9, cat3: 10, hangover: 8, cat5: 7, total: 44, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfSkGrFNmaq/" },
  { sesh: 95, music: 8, substances: 7, cat3: 8, hangover: 5, cat5: 10, total: 38, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfVGcOlNQ9B/" },
  { sesh: 96, music: 5, substances: 0, cat3: 5, hangover: 3, cat5: 10, total: 23, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfXp7BUN4UF/" },
  { sesh: 97, music: 3, substances: 7, cat3: 5, hangover: 6, cat5: 10, total: 31, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfaMn9ytVtP/" },
  { sesh: 98, music: 3, substances: 10, cat3: 7, hangover: 0, cat5: 8, total: 28, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Dfcsh-At1rB/" },
  { sesh: 99, music: 10, substances: 10, cat3: 7, hangover: 7, cat5: 9, total: 43, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DffdUlGt-bc/" },
  { sesh: 101, music: 5, substances: 7, cat3: 2, hangover: 3, cat5: 10, total: 27, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfkhappNI-F/" },
  { sesh: 102, music: 9, substances: 10, cat3: 10, hangover: 8, cat5: 7, total: 44, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfnE-H5tzqr/" },
  { sesh: 103, music: 10, substances: -5, cat3: 8, hangover: 10, cat5: 3, total: 26, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfpsoHQNX9x/" },
  { sesh: 104, music: 8, substances: 10, cat3: 8, hangover: 10, cat5: 8, total: 44, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DfsTX7fNllx/" },
  { sesh: 105, music: 7, substances: 10, cat3: 7, hangover: 3, cat5: 3, total: 30, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Dfux4DRNMHc/" },
  { sesh: 106, music: 9, substances: 3, cat3: 6, hangover: 2, cat5: 0, total: 20, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Dfxfx4StIQ7/" },
  { sesh: 107, music: 7, substances: 7, cat3: 3, hangover: -10, cat5: 8, total: 15, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Df0M32ZNE2H/" },
  { sesh: 108, music: 3, substances: 2, cat3: 6, hangover: 8, cat5: 4, total: 23, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Df2nEfBtxGU/" },
  { sesh: 109, music: 6, substances: 7, cat3: 4, hangover: 0, cat5: 9, total: 27, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Df5GbHszTbq/" },
  { sesh: 110, music: 0, substances: 4, cat3: 8, hangover: 10, cat5: 7, total: 29, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Df7rOZAz6hi/" },
  { sesh: 111, music: 5, substances: 7, cat3: 8, hangover: 10, cat5: 4, total: 34, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/Df-QBFGzyLw/" },
  { sesh: 112, music: 10, substances: 10, cat3: 9, hangover: 10, cat5: 4, total: 43, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgA0u_yT155/" },
  { sesh: 113, music: 8, substances: 8, cat3: 9, hangover: 10, cat5: 2, total: 37, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgDZhjNT4nw/" },
  { sesh: 114, music: 0, substances: 2, cat3: 4, hangover: 0, cat5: 7, total: 13, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgF-UxcTG8K/" },
  { sesh: 115, music: 0, substances: 7, cat3: 8, hangover: 3, cat5: 10, total: 28, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgIjICLTeto/" },
  { sesh: 116, music: 0, substances: 6, cat3: 3, hangover: 0, cat5: 7, total: 16, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgLH-cAzW4U/" },
  { sesh: 117, music: 8, substances: 7, cat3: 7, hangover: 6, cat5: 6, total: 34, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgNsyc_TEZJ/" },
  { sesh: 118, music: 5, substances: 8, cat3: 8, hangover: 9, cat5: 3, total: 33, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgQei5CN7qI/" },
  { sesh: 119, music: 7, substances: 9, cat3: 8, hangover: 0, cat5: 2, total: 26, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgSvfVYznlX/" },
  { sesh: 120, music: 2, substances: 0, cat3: -7, hangover: -10, cat5: 10, total: -5, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgVXjEENTJt/" },
  { sesh: 121, music: 10, substances: 10, cat3: 9, hangover: 10, cat5: 6, total: 45, maxScore: 50, instagram: "https://www.instagram.com/soberlifetom/reel/DgX_5UDT3GG/" },
];

/** Highest sesh number logged so far; derived so new seshes never need a code change elsewhere. */
export const MAX_SESH = Math.max(...SESH_DATA.map((s) => s.sesh));

/** Score as a percentage of that sesh's max, so seshes from different eras (/20, /25, /50) compare fairly. */
export function scorePercent(entry: Pick<Sesh, "total" | "maxScore">): number {
  return Math.round((entry.total / entry.maxScore) * 1000) / 10;
}

/** Ranked by percentage of max score (cross-multiplied to avoid float ties); ties go to the earlier sesh. */
export const RANKED = [...SESH_DATA].sort(
  (a, b) => b.total * a.maxScore - a.total * b.maxScore || a.sesh - b.sesh
);

export const CHUNK_SIZE = 10;
export const CHUNKS: Sesh[][] = [];
for (let i = 0; i < RANKED.length; i += CHUNK_SIZE) {
  CHUNKS.push(RANKED.slice(i, i + CHUNK_SIZE));
}

/** Same 10-at-a-time chunking, but in sesh order (1–45) rather than ranked order. */
export const ORDERED_CHUNKS: Sesh[][] = [];
for (let i = 0; i < SESH_DATA.length; i += CHUNK_SIZE) {
  ORDERED_CHUNKS.push(SESH_DATA.slice(i, i + CHUNK_SIZE));
}

/** Whether a sesh number falls in the old 4-category (out of 20) scoring era. */
export function isOldEra(sesh: number): boolean {
  return sesh >= 14 && sesh <= 39;
}

/** From this sesh onwards Hangover is vaulted and replaced by ROI (Return on Indulgence). The score is still stored in the "hangover" column. */
export const ROI_START = 66;

export function usesRoi(sesh: number): boolean {
  return sesh >= ROI_START;
}

/** Category labels for a given sesh, in a fixed order. "hangover" key is omitted (null) for the old era. From ROI_START the "hangover" key holds ROI. */
export function categoryLabels(sesh: number): { key: "music" | "substances" | "cat3" | "hangover" | "cat5"; label: string }[] {
  if (isOldEra(sesh)) {
    return [
      { key: "music", label: "Music" },
      { key: "substances", label: "Substances" },
      { key: "cat3", label: "Atmosphere/Location" },
      { key: "cat5", label: "Characters/Talent" },
    ];
  }
  if (usesRoi(sesh)) {
    return [
      { key: "music", label: "Music" },
      { key: "substances", label: "Substances" },
      { key: "cat5", label: "Vibes" },
      { key: "cat3", label: "WTF" },
      { key: "hangover", label: "ROI" },
    ];
  }
  return [
    { key: "music", label: "Music" },
    { key: "substances", label: "Substances" },
    { key: "cat5", label: "Vibes" },
    { key: "hangover", label: "Hangover" },
    { key: "cat3", label: "WTF" },
  ];
}

export function categoryBreakdown(entry: Sesh): { label: string; value: number }[] {
  return categoryLabels(entry.sesh).map(({ key, label }) => ({
    label,
    value: (entry[key] as number | null) ?? 0,
  }));
}

/** From this sesh onwards every category is scored -10 to 10 (five categories, out of 50). */
export const TEN_ERA_START = 76;

export function isTenEra(sesh: number): boolean {
  return sesh >= TEN_ERA_START;
}

/** Highest (and, negated, lowest) score a single category can take for a given sesh. */
export function categoryMaxForSesh(sesh: number): number {
  return isTenEra(sesh) ? 10 : 5;
}

export function maxScoreForSesh(sesh: number): number {
  if (isTenEra(sesh)) return 50;
  return isOldEra(sesh) ? 20 : 25;
}

/** Sums a community score row's category values (hangover is null in the old era, counted as 0). */
export function totalOfScores(row: {
  music: number;
  substances: number;
  cat3: number;
  hangover: number | null;
  cat5: number;
}): number {
  return row.music + row.substances + row.cat3 + (row.hangover ?? 0) + row.cat5;
}
