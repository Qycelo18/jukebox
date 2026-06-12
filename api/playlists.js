import express from "express";
const router = express.Router();
export default router;

import {
  getPlaylists,
  getPlaylistById,
  createPlaylist,
} from "#db/queries/playlists";

import { createPlaylistTrack } from "#db/queries/playlist-tracks";
import { getTracksByPlaylistId } from "#db/queries/tracks";

router.get("/", async (req, res) => {
  const playlists = await getPlaylists();
  res.send(playlists);
});

router.post("/", async (req, res) => {
  if (!req.body) res.status(400).send("Request body is required");

  const { name, description } = req.body;
  if (!name || !description)
    res.status(400).send("Name and description required");

  const playlist = await createPlaylist(name, description);
  res.status(201).send(playlist);
});

router.get("/:id", async (req, res) => {
  const { id } = req.params;
  const playlist = await getPlaylistById(id);

  if (!playlist) res.status(404).send("Playlist not found");
  res.send(playlist);
});

router.get("/:id/tracks", async (req, res) => {
  const { id } = req.params;

  const playlist = await getPlaylistById(id);
  if (!playlist) res.status(404).send("Playlist not found");

  const tracks = await getTracksByPlaylistId(playlist.id);
  res.send(tracks);
});

router.post("/:id/tracks", async (req, res) => {
  if (!req.body) res.status(400).send("Request body is required");

  const { trackId } = req.body;
  if (!trackId) res.status(400).send("TrackId is required");

  const { id } = req.params;
  const playlist = await getPlaylistById(id);

  if (!playlist) res.status(404).send("Playlist not found");

  const playlistTrack = await createPlaylistTrack(playlist.id, trackId);
  res.status(201).send(playlistTrack);
});
