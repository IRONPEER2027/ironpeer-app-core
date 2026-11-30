
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, TextInput, Vibration, SafeAreaView } from 'react-native';

const WORKOUTS = {
  FORTRESS: [
    { id: '1', name: '1. OVERHAND BARBELL ROW', target: 'LATS & UPPER BACK (WINGS)', cue: 'Pull bar into lower ribs. 3-second slow negative on every rep.' },
    { id: '2', name: '2. HIGH-PULLEY LAT PULLDOWN', target: 'OUTER LATS & TERES MAJOR', cue: 'Drive elbows straight down toward hips. Full stretch at the top.' },
    { id: '3', name: '3. FLAT BARBELL BENCH PRESS', target: 'CHEST & FRONT DELTS', cue: 'Lower bar with control to mid-chest, explode upward to lockout.' },
  ],
  VAULT: [
    { id: '1', name: '1. SINGLE-ARM DUMBBELL ROW', target: 'LATS & MID-BACK', cue: 'Pull dumbbell toward hip pocket and squeeze hard at the top.' },
    { id: '2', name: '2. DUMBBELL FLOOR / BENCH PRESS', target: 'CHEST & TRICEPS', cue: 'Elbows at 45 degrees. Lower slowly until triceps touch, then press.' },
    { id: '3', name: '3. DUMBBELL GOBLET SQUAT', target: 'QUADS & CORE', cue: 'Hold bell tight to chest. Sink deep and drive through whole foot.' },
  ],
  FORGE: [
    { id: '1', name: '1. STRICT TEMPO PUSH-UPS', target: 'CHEST, SHOULDERS & TRICEPS', cue: '3 seconds down, pause 1 inch off floor, explode up.' },
    { id: '2', name: '2. PRONE SUPERMAN LAT PULLS', target: 'LATS & REAR DELTS (0 WEIGHTS)', cue: 'Chest lifted. Drive elbows back toward ribs and squeeze wings.' },
    { id: '3', name: '3. EXPLOSIVE BODYWEIGHT SQUATS', target: 'QUADS, GLUTES & HAMSTRINGS', cue: 'Drop below parallel with control, fire upward fast.' },
  ],
};

const INTENSITY = {
  FOUNDATION: { label: '🟢 FOUNDATION (EASY)', sets: '3 Sets x 10–12 Controlled Reps' },
  REDLINE: { label: '🟠 REDLINE (HARD)', sets: '3 Sets x 8–12 Reps to Technical Breakdown' },
  BRUTE: { label: '🔴 BRUTE ROAD (BRUTAL)', sets: '3 Sets to Absolute Mechanical Failure + 3s Negatives' },
};

export default function App() {
  const [tab, setTab] = useState('SPLASH'); // SPLASH, GEAR, FORGE, FUEL
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [age, setAge] = useState('');
  const [weapons, setWeapons] = useState('FORTRESS');
  const [level, setLevel] = useState('BRUTE');
  const [done, setDone] = useState([]);
  const [rest, setRest] = useState(0);
  const [simmer, setSimmer] = useState(1800);

  useEffect(() => {
    if (tab !== 'SPLASH') return;
    const t = setTimeout(() => setTab('GEAR'), 2000);
    return () => clearTimeout(t);
  }, [tab]);

  useEffect(() => {
    if (rest <= 0) return;
    const t = setInterval(() => setRest((p) => (p > 0 ? p - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [rest]);

  useEffect(() => {
    if (tab !== 'FUEL' || simmer <= 0) return;
    const t = setInterval(() => setSimmer((p) => (p > 0 ? p - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [tab, simmer]);

  const lockSet = (id) => {
    Vibration.vibrate();
    setRest(120);
    if (!done.includes(id)) {
      const next = [...done, id];
      setDone(next);
      if (next.length >= WORKOUTS[weapons].length) {
        setTimeout(() => { setSimmer(1800); setTab('FUEL'); }, 600);
      }
    }
  };

  const fmt = (s) => `${Math.floor(s / 60)}:${s % 60 < 10 ? '0' : ''}${s % 60}`;

  if (tab === 'SPLASH') {
    return (
      <View style={s.splash}>
        <Text style={s.anchor}>⚓</Text>
        <Text style={s.splashTitle}>IRONPEER</Text>
        <Text style={s.splashTag}>NO PAIN NO GAIN</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={s.bg}>
      <View style={s.hdr}>
        <Text style={s.logo}>⚓ IRONPEER</Text>
        <Text style={s.tag}>NO PAIN NO GAIN</Text>
      </View>

      {tab === 'GEAR' && (
        <ScrollView contentContainerStyle={s.pad}>
          <Text style={s.h1}>⚓ GEAR & CALIBRATION</Text>
          <Text style={s.sub}>Set your stats, weapons (0 weights to heavy iron), and effort.</Text>

          <TextInput style={s.inp} placeholder="Height (cm) e.g. 178" placeholderTextColor="#666" keyboardType="numeric" value={height} onChangeText={setHeight} />
          <TextInput style={s.inp} placeholder="Weight (kg) e.g. 82" placeholderTextColor="#666" keyboardType="numeric" value={weight} onChangeText={setWeight} />
          <TextInput style={s.inp} placeholder="Age e.g. 34" placeholderTextColor="#666" keyboardType="numeric" value={age} onChangeText={setAge} />

          <Text style={s.sec}>1. SELECT WEAPONS</Text>
          <TouchableOpacity style={[s.card, weapons === 'FORGE' && s.cardActive]} onPress={() => { setWeapons('FORGE'); setDone([]); }}>
            <Text style={s.cTitle}>🪶 THE BODYWEIGHT FORGE (0 WEIGHTS)</Text>
            <Text style={s.cSub}>Pure calisthenics & floor grit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.card, weapons === 'VAULT' && s.cardActive]} onPress={() => { setWeapons('VAULT'); setDone([]); }}>
            <Text style={s.cTitle}>🎚️ THE DUMBBELL VAULT</Text>
            <Text style={s.cSub}>Dumbbells & bench hypertrophy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.card, weapons === 'FORTRESS' && s.cardActive]} onPress={() => { setWeapons('FORTRESS'); setDone([]); }}>
            <Text style={s.cTitle}>🏗️ THE IRON FORTRESS</Text>
            <Text style={s.cSub}>Barbells, racks & cables • Maximum volume</Text>
          </TouchableOpacity>

          <Text style={s.sec}>2. SELECT INTENSITY</Text>
          <TouchableOpacity style={[s.card, level === 'FOUNDATION' && s.cardActive]} onPress={() => setLevel('FOUNDATION')}>
            <Text style={s.cTitle}>🟢 FOUNDATION (EASY)</Text>
            <Text style={s.cSub}>Controlled tempo • Build form & conditioning</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.card, level === 'REDLINE' && s.cardActive]} onPress={() => setLevel('REDLINE')}>
            <Text style={s.cTitle}>🟠 REDLINE (HARD)</Text>
            <Text style={s.cSub}>High volume • Push to the limit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[s.card, level === 'BRUTE' && s.cardActive]} onPress={() => setLevel('BRUTE')}>
            <Text style={s.cTitle}>🔴 BRUTE ROAD (BRUTAL)</Text>
            <Text style={s.cSub}>3s slow negatives • Absolute mechanical failure</Text>
          </TouchableOpacity>

          <TouchableOpacity style={s.btn} onPress={() => setTab('FORGE')}>
            <Text style={s.btnTxt}>ENTER THE FORGE ➔</Text>
          </TouchableOpacity>
        </ScrollView>
      )}

      {tab === 'FORGE' && (
        <ScrollView contentContainerStyle={s.pad}>
          <Text style={s.cTitle}>{INTENSITY[level]?.label}</Text>
          <Text style={s.target}>{INTENSITY[level]?.sets}</Text>
          {rest > 0 && (
            <View style={s.timer}>
              <Text style={s.target}>⏱️ REST & RELOAD</Text>
              <Text style={s.clock}>{fmt(rest)}</Text>
            </View>
          )}
          {WORKOUTS[weapons]?.map((ex) => (
            <View key={ex.id} style={s.card}>
              <Text style={s.cTitle}>{ex.name}</Text>
              <Text style={s.target}>🎯 TARGET: {ex.target}</Text>
              <Text style={s.cue}>"{ex.cue}"</Text>
              <TouchableOpacity style={[s.btn, done.includes(ex.id) && s.btnDone]} onPress={() => lockSet(ex.id)}>
                <Text style={s.btnTxt}>{done.includes(ex.id) ? '✅ SET LOCKED (120s REST)' : '🥊 HIT FAILURE LOCK'}</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}

      {tab === 'FUEL' && (
        <ScrollView contentContainerStyle={s.pad}>
          <View style={s.box}>
            <Text style={s.h1}>🥩 FUEL & SIMMER DOWN</Text>
            <Text style={s.clock}>{fmt(simmer)}</Text>
            <Text style={s.copy}>"Steel is forged in the fire, but it hardens when it cools. Hydrate, get your protein in, and rebuild."</Text>
            <Text style={s.perk}>💧 Hydration: 500ml–750ml water + electrolytes</Text>
            <Text style={s.perk}>🥩 Protein Target: 35g–45g within 60 mins</Text>
            <TouchableOpacity style={s.btn} onPress={() => { setSimmer(1800); setDone([]); setTab('FORGE'); }}>
              <Text style={s.btnTxt}>RESET & BACK TO FORGE</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      <View style={s.nav}>
        <TouchableOpacity style={s.navBtn} onPress={() => setTab('FORGE')}>
          <Text style={[s.navIcon, tab === 'FORGE' && s.navActive]}>🔥</Text>
          <Text style={[s.navTxt, tab === 'FORGE' && s.navActive]}>FORGE</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.navBtn} onPress={() => setTab('FUEL')}>
          <Text style={[s.navIcon, tab === 'FUEL' && s.navActive]}>🥩</Text>
          <Text style={[s.navTxt, tab === 'FUEL' && s.navActive]}>FUEL</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.navBtn} onPress={() => setTab('GEAR')}>
          <Text style={[s.navIcon, tab === 'GEAR' && s.navActive]}>⚓</Text>
          <Text style={[s.navTxt, tab === 'GEAR' && s.navActive]}>GEAR</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  splash: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', padding: 20 },
  anchor: { fontSize: 96, color: '#007BFF', marginBottom: 24 },
  splashTitle: { fontSize: 44, fontWeight: '900', color: '#007BFF', letterSpacing: 3 },
  splashTag: { fontSize: 14, fontWeight: '800', color: '#4DA3FF', letterSpacing: 2, marginTop: 8 },
  bg: { flex: 1, backgroundColor: '#0A0A0A', paddingTop: 35 },
  hdr: { alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1A1A1A', paddingBottom: 12 },
  logo: { fontSize: 28, fontWeight: '900', color: '#007BFF', letterSpacing: 2 },
  tag: { fontSize: 10, color: '#4DA3FF', marginTop: 2, fontWeight: '700' },
