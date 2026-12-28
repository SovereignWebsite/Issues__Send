package main

import "hash/crc32"

// crc16 is CRC-16/CCITT-FALSE: polynomial 0x1021, start 0xFFFF,
// no reflection, no final XOR.
func crc16(b []byte) uint16 {
	c := uint16(0xFFFF)
	for _, x := range b {
		c ^= uint16(x) << 8
		for i := 0; i < 8; i++ {
			if c&0x8000 != 0 {
				c = c<<1 ^ 0x1021
			} else {
				c <<= 1
			}
		}
	}
	return c
}

// crc32IEEE is the usual CRC-32, as in PNG and zip.
func crc32IEEE(b []byte) uint32 { return crc32.ChecksumIEEE(b) }
