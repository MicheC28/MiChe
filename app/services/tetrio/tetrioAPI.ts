'use server'
import type TetrioZenithStats from "../../types/tetrioZenith";
import type TetrioUserInfo from "../../types/tetrioUserInfo";
import { use } from "react";

export async function getTetrioZenithData() {
  const url = `${import.meta.env.VITE_BASE_URL}/api/Tetrio/zenith`;
  console.log("TETR.IO API URL:", url);

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const responseData = await response.json();
    // console.log(responseData);

    let tetrioZenithStats = {
      peakRank: responseData.data.best.record.results.stats.zenith.peakrank, 
      altitude: responseData.data.best.record.results.stats.zenith.altitude,
      floorNumber: responseData.data.best.record.results.stats.zenith.floor,
      totalLinesCleared: responseData.data.best.record.results.stats.lines,
      apm: responseData.data.best.record.results.aggregatestats.apm,
      pps: responseData.data.best.record.results.aggregatestats.pps,
      vsScore: responseData.data.best.record.results.aggregatestats.vsscore,
      garbageSent: responseData.data.best.record.results.stats.garbage.sent,
      garbageReceived: responseData.data.best.record.results.stats.garbage.received,
    }
    console.log(tetrioZenithStats);

    return tetrioZenithStats;
  } catch (error) {
    console.error("Error fetching TETR.IO data:", error);
    return null;
  }
}


export async function getTetrioUserData() {
  const url = `${import.meta.env.VITE_BASE_URL}/api/Tetrio/userinfo`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const responseData = await response.json();
    // console.log(responseData);

    let tetrioUserInfo = {
      username: responseData.data.username, 
      xp: responseData.data.xp,
    }
    
    return tetrioUserInfo;
  } catch (error) {
    console.error("Error fetching TETR.IO data:", error);
    return null;
  }
}
