--
-- PostgreSQL database dump
--

\restrict GlcHJPhKawJe5CvPfcyxbIvr2IetxQ67xcpo23MyQXUQifhLDpkaJPRdGvweWXJ

-- Dumped from database version 17.12
-- Dumped by pg_dump version 17.12

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: estudiantes; Type: TABLE; Schema: public; Owner: colegio
--

CREATE TABLE public.estudiantes (
    id integer NOT NULL,
    documento character varying(12) NOT NULL,
    nombre character varying(80) NOT NULL,
    apellido character varying(80) NOT NULL,
    grado smallint NOT NULL,
    creado_en timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT estudiantes_grado_check CHECK (((grado >= 0) AND (grado <= 11)))
);


ALTER TABLE public.estudiantes OWNER TO colegio;

--
-- Name: estudiantes_id_seq; Type: SEQUENCE; Schema: public; Owner: colegio
--

ALTER TABLE public.estudiantes ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME public.estudiantes_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Data for Name: estudiantes; Type: TABLE DATA; Schema: public; Owner: colegio
--

COPY public.estudiantes (id, documento, nombre, apellido, grado, creado_en) FROM stdin;
1	1065100001	Valentina	Araújo	0	2026-12-03 22:04:38.758573+00
2	1065100002	Santiago	Bolaño	1	2026-12-03 22:04:38.758573+00
3	1065100003	Isabella	Castro	3	2026-12-03 22:04:38.758573+00
4	1065100004	Matías	Daza	5	2026-12-03 22:04:38.758573+00
5	1065100005	Mariana	Escalona	5	2026-12-03 22:04:38.758573+00
6	1065100006	Samuel	Fuentes	7	2026-12-03 22:04:38.758573+00
7	1065100007	Luciana	Gutiérrez	9	2026-12-03 22:04:38.758573+00
8	1065100008	Sebastián	Hinojosa	11	2026-12-03 22:04:38.758573+00
9	1065999001	Ayner	Castro	11	2026-12-03 22:04:46.201703+00
\.


--
-- Name: estudiantes_id_seq; Type: SEQUENCE SET; Schema: public; Owner: colegio
--

SELECT pg_catalog.setval('public.estudiantes_id_seq', 41, true);


--
-- Name: estudiantes estudiantes_documento_key; Type: CONSTRAINT; Schema: public; Owner: colegio
--

ALTER TABLE ONLY public.estudiantes
    ADD CONSTRAINT estudiantes_documento_key UNIQUE (documento);


--
-- Name: estudiantes estudiantes_pkey; Type: CONSTRAINT; Schema: public; Owner: colegio
--

ALTER TABLE ONLY public.estudiantes
    ADD CONSTRAINT estudiantes_pkey PRIMARY KEY (id);


--
-- Name: idx_estudiantes_grado; Type: INDEX; Schema: public; Owner: colegio
--

CREATE INDEX idx_estudiantes_grado ON public.estudiantes USING btree (grado);


--
-- PostgreSQL database dump complete
--

\unrestrict GlcHJPhKawJe5CvPfcyxbIvr2IetxQ67xcpo23MyQXUQifhLDpkaJPRdGvweWXJ

