package com.jams.service;

import org.hashids.Hashids;
import org.springframework.stereotype.Service;

@Service
public class IdEncoderService {

    private final Hashids hashids;

    public IdEncoderService(Hashids hashids) {
        this.hashids = hashids;
    }

    public String encode(Long id) {
        return hashids.encode(id);
    }

    public Long decode(String encodedId) {

        long[] decodedIds = hashids.decode(encodedId);

        if (decodedIds.length == 0) {
            throw new IllegalArgumentException("Invalid ID.");
        }

        return decodedIds[0];
    }
}